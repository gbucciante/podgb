import org.objectweb.asm.*;
import java.nio.file.*;
import java.util.*;
import java.util.zip.*;

/**
 * PodGB build step: copies classes from jars/dirs into one output dir, redirecting calls to
 * Java 9-16 APIs missing on older Android to it.podgb.compat.J, and capping the class version.
 * Usage: java Rewrite J.class outDir in1 [in2 ...]
 */
public class Rewrite {
    static Set<String> shim = new HashSet<>();
    static final String JN = "it/podgb/compat/J";
    static final Set<String> BUF_M = Set.of("position", "limit", "mark", "reset", "clear", "flip", "rewind");
    static int redirected = 0;

    public static void main(String[] a) throws Exception {
        new ClassReader(Files.readAllBytes(Paths.get(a[0]))).accept(new ClassVisitor(Opcodes.ASM9) {
            public MethodVisitor visitMethod(int acc, String n, String d, String s, String[] e) {
                if ((acc & Opcodes.ACC_PUBLIC) != 0) shim.add(n + d);
                return null;
            }
        }, ClassReader.SKIP_CODE);
        Path out = Paths.get(a[1]);
        for (int i = 2; i < a.length; i++) {
            Path p = Paths.get(a[i]);
            if (Files.isDirectory(p)) {
                try (var s = Files.walk(p)) {
                    for (Path q : (Iterable<Path>) s::iterator) if (q.toString().endsWith(".class"))
                        write(out, p.relativize(q).toString(), Files.readAllBytes(q));
                }
            } else try (ZipFile z = new ZipFile(p.toFile())) {
                for (var e : Collections.list(z.entries())) {
                    String n = e.getName();
                    if (!n.endsWith(".class") || n.startsWith("META-INF/") || n.endsWith("module-info.class")) continue;
                    write(out, n, z.getInputStream(e).readAllBytes());
                }
            }
        }
        System.out.println("redirected calls: " + redirected);
    }

    static void write(Path out, String name, byte[] b) throws Exception {
        ClassReader r = new ClassReader(b);
        ClassWriter w = new ClassWriter(0);
        r.accept(new ClassVisitor(Opcodes.ASM9, w) {
            public void visit(int v, int acc, String n, String s, String sup, String[] itf) {
                int major = v & 0xFFFF;
                super.visit(major > 55 ? 55 : v, acc, n, s, sup, itf);
            }
            public MethodVisitor visitMethod(int acc, String n, String d, String s, String[] e) {
                return new MethodVisitor(Opcodes.ASM9, super.visitMethod(acc, n, d, s, e)) {
                    // MethodParameters con nomi nulli manda in crash D8 3.1: li togliamo
                    public void visitParameter(String pn, int pacc) { }
                    public void visitMethodInsn(int op, String o, String mn, String md, boolean itf) {
                        if (o.startsWith("java/")) {
                            String simple = o.substring(o.lastIndexOf('/') + 1);
                            String sd = op == Opcodes.INVOKESTATIC ? md : "(L" + o + ";" + md.substring(1);
                            if (shim.contains(simple + "_" + mn + sd)) {
                                redirected++;
                                super.visitMethodInsn(Opcodes.INVOKESTATIC, JN, simple + "_" + mn, sd, false);
                                return;
                            }
                            if (o.startsWith("java/nio/") && o.endsWith("Buffer") && !o.equals("java/nio/Buffer")
                                    && op == Opcodes.INVOKEVIRTUAL && BUF_M.contains(mn) && md.endsWith(")L" + o + ";")) {
                                redirected++;
                                super.visitMethodInsn(op, "java/nio/Buffer", mn,
                                        md.substring(0, md.indexOf(')') + 1) + "Ljava/nio/Buffer;", false);
                                super.visitTypeInsn(Opcodes.CHECKCAST, o);
                                return;
                            }
                        }
                        super.visitMethodInsn(op, o, mn, md, itf);
                    }
                };
            }
        }, 0);
        Path f = out.resolve(name);
        Files.createDirectories(f.getParent());
        Files.write(f, w.toByteArray());
    }
}
