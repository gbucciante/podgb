import org.objectweb.asm.*;
import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.zip.*;

/** Reports references from app classes to platform classes/members missing in a given android.jar. */
public class ApiCheck {
    static class C { String sup; String[] itf; Set<String> m = new HashSet<>(); Set<String> f = new HashSet<>(); }
    static Map<String, C> plat = new HashMap<>(), app = new HashMap<>();
    static Map<String, Set<String>> missing = new TreeMap<>();

    public static void main(String[] a) throws Exception {
        load(Paths.get(a[0]), plat, false);
        for (int i = 1; i < a.length; i++) load(Paths.get(a[i]), app, true);
        for (String k : missing.keySet()) System.out.println(k + "   <- " + String.join(", ", missing.get(k)));
    }

    static List<byte[]> pending = new ArrayList<>();
    static void load(Path p, Map<String, C> into, boolean scan) throws Exception {
        List<byte[]> bytes = new ArrayList<>();
        if (Files.isDirectory(p)) {
            try (var s = Files.walk(p)) { for (Path q : (Iterable<Path>) s::iterator) if (q.toString().endsWith(".class")) bytes.add(Files.readAllBytes(q)); }
        } else try (ZipFile z = new ZipFile(p.toFile())) {
            for (var e : Collections.list(z.entries())) if (e.getName().endsWith(".class") && !e.getName().startsWith("META-INF/"))
                bytes.add(z.getInputStream(e).readAllBytes());
        }
        for (byte[] b : bytes) {
            ClassReader r = new ClassReader(b);
            C c = new C(); c.sup = r.getSuperName(); c.itf = r.getInterfaces();
            r.accept(new ClassVisitor(Opcodes.ASM9) {
                public MethodVisitor visitMethod(int acc, String n, String d, String s, String[] e) { c.m.add(n + d); return null; }
                public FieldVisitor visitField(int acc, String n, String d, String s, Object v) { c.f.add(n); return null; }
            }, ClassReader.SKIP_CODE);
            into.put(r.getClassName(), c);
        }
        if (scan) pending.addAll(bytes);
        if (scan && into == app) { /* scan after all app loaded: done lazily in main end */ }
        if (scan && p.equals(lastArg)) scanAll();
    }
    static Path lastArg;
    static { }
    static void scanAll() {}

    static C find(String o) { C c = app.get(o); return c != null ? c : plat.get(o); }
    static boolean hasM(String o, String nd, int depth) {
        if (o == null || depth > 40) return false;
        if (o.startsWith("[")) return true;
        C c = find(o); if (c == null) return false;
        if (c.m.contains(nd)) return true;
        if (hasM(c.sup, nd, depth + 1)) return true;
        for (String i : c.itf) if (hasM(i, nd, depth + 1)) return true;
        return false;
    }
    static boolean hasF(String o, String n, int depth) {
        if (o == null || depth > 40) return false;
        C c = find(o); if (c == null) return false;
        if (c.f.contains(n)) return true;
        if (hasF(c.sup, n, depth + 1)) return true;
        for (String i : c.itf) if (hasF(i, n, depth + 1)) return true;
        return false;
    }
    static void miss(String what, String from) { missing.computeIfAbsent(what, k -> new TreeSet<>()).add(from); }

    static {
        Runtime.getRuntime().addShutdownHook(new Thread(() -> {}));
    }

    // second pass invoked via static init trick avoided; do it explicitly:
    static void scan(byte[] b) {
        ClassReader r = new ClassReader(b);
        String me = r.getClassName();
        r.accept(new ClassVisitor(Opcodes.ASM9) {
            public MethodVisitor visitMethod(int acc, String n, String d, String s, String[] e) {
                return new MethodVisitor(Opcodes.ASM9) {
                    void type(String t) {
                        while (t.startsWith("[")) t = t.substring(1);
                        if (t.startsWith("L") && t.endsWith(";")) t = t.substring(1, t.length() - 1);
                        if (t.length() == 1) return;
                        if (find(t) == null) miss("CLASS " + t, me);
                    }
                    public void visitMethodInsn(int op, String o, String mn, String md, boolean itf) {
                        if (app.containsKey(o)) return;
                        if (o.startsWith("[")) return;
                        if (find(o) == null) { miss("CLASS " + o, me); return; }
                        if (!hasM(o, mn + md, 0)) miss("METHOD " + o + "." + mn + md, me);
                    }
                    public void visitFieldInsn(int op, String o, String fn, String fd) {
                        if (app.containsKey(o)) return;
                        if (find(o) == null) { miss("CLASS " + o, me); return; }
                        if (!hasF(o, fn, 0)) miss("FIELD " + o + "." + fn, me);
                    }
                    public void visitTypeInsn(int op, String t) { if (!app.containsKey(t)) type(t); }
                    public void visitLdcInsn(Object v) { if (v instanceof Type) type(((Type) v).getDescriptor()); }
                    public void visitInvokeDynamicInsn(String n2, String d2, Handle h, Object... args) {
                        if (!h.getOwner().equals("java/lang/invoke/LambdaMetafactory")) miss("INDY " + h.getOwner() + "." + h.getName(), me);
                    }
                };
            }
        }, 0);
    }

    static {
        // nothing
    }

    public static void run(String[] a) {}
    static {
        Thread.setDefaultUncaughtExceptionHandler((t, e) -> { e.printStackTrace(); System.exit(1); });
    }

    // entry used by the build: java ApiCheck android.jar dirOrJar...
    static { }
    static class Main {
        public static void main(String[] a) throws Exception {
            load(Paths.get(a[0]), plat, false);
            for (int i = 1; i < a.length; i++) load(Paths.get(a[i]), app, true);
            for (byte[] b : pending) scan(b);
            for (String k : missing.keySet()) {
                Set<String> s = missing.get(k);
                List<String> l = new ArrayList<>(s);
                System.out.println(k + "   <- " + l.subList(0, Math.min(3, l.size())) + (l.size() > 3 ? " +" + (l.size() - 3) : ""));
            }
        }
    }
}
