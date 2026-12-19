package it.podgb.compat;

import java.math.BigInteger;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.Charset;
import java.util.*;
import java.util.function.Supplier;
import java.util.stream.Collector;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/**
 * PodGB: sostituti delle API Java 9-16 che mancano su Android 8-10.
 * Il passo "rewrite" della build reindirizza qui le chiamate (Classe.metodo -> J.Classe_metodo).
 */
@SuppressWarnings({"rawtypes", "unchecked"})
public final class J {
    private J() { }

    static List listOf(Object[] a) {
        for (Object o : a) if (o == null) throw new NullPointerException();
        return Collections.unmodifiableList(new ArrayList(Arrays.asList(a)));
    }
    static Set setOf(Object[] a) {
        LinkedHashSet s = new LinkedHashSet();
        for (Object o : a) { if (o == null) throw new NullPointerException(); if (!s.add(o)) throw new IllegalArgumentException("duplicate: " + o); }
        return Collections.unmodifiableSet(s);
    }
    static Map mapOf(Object[] kv) {
        LinkedHashMap m = new LinkedHashMap();
        for (int i = 0; i < kv.length; i += 2) {
            if (kv[i] == null || kv[i + 1] == null) throw new NullPointerException();
            if (m.put(kv[i], kv[i + 1]) != null) throw new IllegalArgumentException("duplicate key: " + kv[i]);
        }
        return Collections.unmodifiableMap(m);
    }
    public static List List_of(Object[] a) { return listOf(a.clone()); }
    public static Set Set_of(Object[] a) { return setOf(a); }
    public static List List_copyOf(Collection c) { return listOf(c.toArray()); }
    public static Set Set_copyOf(Collection c) { return setOf(new LinkedHashSet(c).toArray()); }
    public static Map Map_copyOf(Map m) { return Collections.unmodifiableMap(new LinkedHashMap(m)); }
    public static Map.Entry Map_entry(Object k, Object v) { return new AbstractMap.SimpleImmutableEntry(Objects.requireNonNull(k), Objects.requireNonNull(v)); }
    public static List List_of() { return listOf(new Object[]{}); }
    public static Set Set_of() { return setOf(new Object[]{}); }
    public static List List_of(Object e0) { return listOf(new Object[]{e0}); }
    public static Set Set_of(Object e0) { return setOf(new Object[]{e0}); }
    public static List List_of(Object e0, Object e1) { return listOf(new Object[]{e0, e1}); }
    public static Set Set_of(Object e0, Object e1) { return setOf(new Object[]{e0, e1}); }
    public static List List_of(Object e0, Object e1, Object e2) { return listOf(new Object[]{e0, e1, e2}); }
    public static Set Set_of(Object e0, Object e1, Object e2) { return setOf(new Object[]{e0, e1, e2}); }
    public static List List_of(Object e0, Object e1, Object e2, Object e3) { return listOf(new Object[]{e0, e1, e2, e3}); }
    public static Set Set_of(Object e0, Object e1, Object e2, Object e3) { return setOf(new Object[]{e0, e1, e2, e3}); }
    public static List List_of(Object e0, Object e1, Object e2, Object e3, Object e4) { return listOf(new Object[]{e0, e1, e2, e3, e4}); }
    public static Set Set_of(Object e0, Object e1, Object e2, Object e3, Object e4) { return setOf(new Object[]{e0, e1, e2, e3, e4}); }
    public static List List_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5) { return listOf(new Object[]{e0, e1, e2, e3, e4, e5}); }
    public static Set Set_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5) { return setOf(new Object[]{e0, e1, e2, e3, e4, e5}); }
    public static List List_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6) { return listOf(new Object[]{e0, e1, e2, e3, e4, e5, e6}); }
    public static Set Set_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6) { return setOf(new Object[]{e0, e1, e2, e3, e4, e5, e6}); }
    public static List List_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6, Object e7) { return listOf(new Object[]{e0, e1, e2, e3, e4, e5, e6, e7}); }
    public static Set Set_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6, Object e7) { return setOf(new Object[]{e0, e1, e2, e3, e4, e5, e6, e7}); }
    public static List List_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6, Object e7, Object e8) { return listOf(new Object[]{e0, e1, e2, e3, e4, e5, e6, e7, e8}); }
    public static Set Set_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6, Object e7, Object e8) { return setOf(new Object[]{e0, e1, e2, e3, e4, e5, e6, e7, e8}); }
    public static List List_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6, Object e7, Object e8, Object e9) { return listOf(new Object[]{e0, e1, e2, e3, e4, e5, e6, e7, e8, e9}); }
    public static Set Set_of(Object e0, Object e1, Object e2, Object e3, Object e4, Object e5, Object e6, Object e7, Object e8, Object e9) { return setOf(new Object[]{e0, e1, e2, e3, e4, e5, e6, e7, e8, e9}); }
    public static Map Map_of() { return mapOf(new Object[]{}); }
    public static Map Map_of(Object k0, Object v0) { return mapOf(new Object[]{k0, v0}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1) { return mapOf(new Object[]{k0, v0, k1, v1}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2, Object k3, Object v3) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2, k3, v3}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2, Object k3, Object v3, Object k4, Object v4) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2, k3, v3, k4, v4}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2, Object k3, Object v3, Object k4, Object v4, Object k5, Object v5) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2, k3, v3, k4, v4, k5, v5}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2, Object k3, Object v3, Object k4, Object v4, Object k5, Object v5, Object k6, Object v6) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2, k3, v3, k4, v4, k5, v5, k6, v6}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2, Object k3, Object v3, Object k4, Object v4, Object k5, Object v5, Object k6, Object v6, Object k7, Object v7) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2, k3, v3, k4, v4, k5, v5, k6, v6, k7, v7}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2, Object k3, Object v3, Object k4, Object v4, Object k5, Object v5, Object k6, Object v6, Object k7, Object v7, Object k8, Object v8) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2, k3, v3, k4, v4, k5, v5, k6, v6, k7, v7, k8, v8}); }
    public static Map Map_of(Object k0, Object v0, Object k1, Object v1, Object k2, Object v2, Object k3, Object v3, Object k4, Object v4, Object k5, Object v5, Object k6, Object v6, Object k7, Object v7, Object k8, Object v8, Object k9, Object v9) { return mapOf(new Object[]{k0, v0, k1, v1, k2, v2, k3, v3, k4, v4, k5, v5, k6, v6, k7, v7, k8, v8, k9, v9}); }

    public static Object Objects_requireNonNullElse(Object o, Object d) { return o != null ? o : Objects.requireNonNull(d, "defaultObj"); }
    public static Object Objects_requireNonNullElseGet(Object o, Supplier s) { return o != null ? o : Objects.requireNonNull(s.get()); }

    public static String URLDecoder_decode(String s, Charset c) {
        try { return URLDecoder.decode(s, c.name()); } catch (java.io.UnsupportedEncodingException e) { throw new IllegalArgumentException(e); }
    }
    public static String URLEncoder_encode(String s, Charset c) {
        try { return URLEncoder.encode(s, c.name()); } catch (java.io.UnsupportedEncodingException e) { throw new IllegalArgumentException(e); }
    }

    public static Collector Collectors_toUnmodifiableList() {
        return Collectors.collectingAndThen(Collectors.toList(), new java.util.function.Function() {
            public Object apply(Object l) { return Collections.unmodifiableList((List) l); }
        });
    }
    public static Collector Collectors_toUnmodifiableSet() {
        return Collectors.collectingAndThen(Collectors.toCollection(new Supplier() { public Object get() { return new LinkedHashSet(); } }),
            new java.util.function.Function() { public Object apply(Object s) { return Collections.unmodifiableSet((Set) s); } });
    }

    public static long Math_multiplyHigh(long x, long y) {
        // Hacker's Delight, come in OpenJDK
        long x1 = x >> 32, x2 = x & 0xFFFFFFFFL, y1 = y >> 32, y2 = y & 0xFFFFFFFFL;
        long z2 = x2 * y2;
        long t = x1 * y2 + (z2 >>> 32);
        long z1 = t & 0xFFFFFFFFL;
        long z0 = t >> 32;
        z1 += x2 * y1;
        return x1 * y1 + z0 + (z1 >> 32);
    }

    // metodi d'istanza: il primo parametro e' l'oggetto
    public static boolean String_isBlank(String s) {
        for (int i = 0; i < s.length(); i++) if (!Character.isWhitespace(s.charAt(i))) return false;
        return true;
    }
    public static String String_strip(String s) {
        int a = 0, b = s.length();
        while (a < b && Character.isWhitespace(s.charAt(a))) a++;
        while (b > a && Character.isWhitespace(s.charAt(b - 1))) b--;
        return s.substring(a, b);
    }
    public static String String_repeat(String s, int n) {
        if (n < 0) throw new IllegalArgumentException();
        StringBuilder sb = new StringBuilder(s.length() * n);
        for (int i = 0; i < n; i++) sb.append(s);
        return sb.toString();
    }
    public static Optional Optional_or(Optional o, Supplier s) { return o.isPresent() ? o : (Optional) Objects.requireNonNull(s.get()); }
    public static Stream Optional_stream(Optional o) { return o.isPresent() ? Stream.of(o.get()) : Stream.empty(); }
    public static boolean Optional_isEmpty(Optional o) { return !o.isPresent(); }
    public static List Stream_toList(Stream s) { return Collections.unmodifiableList(new ArrayList(Arrays.asList(s.toArray()))); }
    public static int BigInteger_intValueExact(BigInteger b) {
        if (b.bitLength() > 31) throw new ArithmeticException("BigInteger out of int range");
        return b.intValue();
    }
}
