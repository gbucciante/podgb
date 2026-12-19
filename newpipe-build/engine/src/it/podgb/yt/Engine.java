package it.podgb.yt;

import org.json.JSONArray;
import org.json.JSONObject;
import org.schabi.newpipe.extractor.Image;
import org.schabi.newpipe.extractor.InfoItem;
import org.schabi.newpipe.extractor.ListExtractor;
import org.schabi.newpipe.extractor.MediaFormat;
import org.schabi.newpipe.extractor.NewPipe;
import org.schabi.newpipe.extractor.Page;
import org.schabi.newpipe.extractor.ServiceList;
import org.schabi.newpipe.extractor.StreamingService;
import org.schabi.newpipe.extractor.channel.ChannelInfoItem;
import org.schabi.newpipe.extractor.downloader.Downloader;
import org.schabi.newpipe.extractor.downloader.Request;
import org.schabi.newpipe.extractor.downloader.Response;
import org.schabi.newpipe.extractor.exceptions.ReCaptchaException;
import org.schabi.newpipe.extractor.localization.ContentCountry;
import org.schabi.newpipe.extractor.localization.Localization;
import org.schabi.newpipe.extractor.playlist.PlaylistExtractor;
import org.schabi.newpipe.extractor.search.SearchExtractor;
import org.schabi.newpipe.extractor.services.youtube.YoutubeParsingHelper;
import org.schabi.newpipe.extractor.stream.AudioStream;
import org.schabi.newpipe.extractor.stream.DeliveryMethod;
import org.schabi.newpipe.extractor.stream.StreamExtractor;
import org.schabi.newpipe.extractor.stream.StreamInfoItem;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.zip.GZIPInputStream;

/**
 * Motore YouTube di PodGB: NewPipe Extractor (GPLv3) dentro un modulo che l'app carica a parte,
 * cosi' si puo' aggiornare (firmato) senza reinstallare l'APK quando YouTube cambia qualcosa.
 * L'app lo chiama per riflessione: firme dei metodi pubblici = contratto API 1. Tutto passa come testo JSON.
 */
public final class Engine {
    public static final int API = 1;
    static final String BROWSER_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0";
    private static boolean ready;

    private Engine() { }

    public static int api() { return API; }

    /** Versione di NewPipe Extractor dentro questo modulo (la scrive build-engine.sh). */
    public static String version() { return EngineVersion.EXTRACTOR; }

    public static synchronized void init() {
        if (ready) return;
        NewPipe.init(new Dl(), new Localization("it", "IT"), new ContentCountry("IT"));
        ready = true;
    }

    private static StreamingService yt() { init(); return ServiceList.YouTube; }

    private static final Pattern VID = Pattern.compile("(?:v=|youtu\\.be/|/shorts/|/embed/|/live/|^)([\\w-]{11})(?:[&?#/]|$)");
    private static final Pattern CH = Pattern.compile("(UC[\\w-]{22})");

    static String videoId(String s) {
        if (s == null) return null;
        Matcher m = VID.matcher(s.trim());
        return m.find() ? m.group(1) : null;
    }

    private static String best(List<Image> imgs) {
        if (imgs == null || imgs.isEmpty()) return "";
        Image b = imgs.get(0);
        for (Image i : imgs) if (i.getWidth() > b.getWidth()) b = i;
        String u = b.getUrl();
        return u.startsWith("//") ? "https:" + u : u;
    }

    /** Cerca canali e video: {items:[...]} */
    public static String search(String query) throws Exception {
        StreamingService s = yt();
        SearchExtractor ex = s.getSearchExtractor(query);
        ex.fetchPage();
        JSONArray out = new JSONArray();
        for (InfoItem it : ex.getInitialPage().getItems()) {
            JSONObject o = new JSONObject();
            o.put("name", it.getName());
            o.put("url", it.getUrl());
            o.put("thumb", best(it.getThumbnails()));
            if (it instanceof ChannelInfoItem) {
                ChannelInfoItem c = (ChannelInfoItem) it;
                Matcher m = CH.matcher(c.getUrl());
                if (!m.find()) continue;
                o.put("kind", "channel");
                o.put("channelId", m.group(1));
                o.put("subs", c.getSubscriberCount());
                o.put("desc", c.getDescription() == null ? "" : c.getDescription());
            } else if (it instanceof StreamInfoItem) {
                StreamInfoItem v = (StreamInfoItem) it;
                String id = videoId(v.getUrl());
                if (id == null) continue;
                o.put("kind", "video");
                o.put("videoId", id);
                o.put("uploader", v.getUploaderName() == null ? "" : v.getUploaderName());
                o.put("uploaderUrl", v.getUploaderUrl() == null ? "" : v.getUploaderUrl());
                Matcher m = CH.matcher(v.getUploaderUrl() == null ? "" : v.getUploaderUrl());
                if (m.find()) o.put("channelId", m.group(1));
                o.put("duration", v.getDuration());
                try { if (v.getUploadDate() != null) o.put("date", v.getUploadDate().offsetDateTime().toInstant().toEpochMilli()); } catch (Exception e) { /* data assente */ }
                if (o.optLong("date") == 0 && v.getTextualUploadDate() != null) o.put("dateText", v.getTextualUploadDate());
            } else continue;
            out.put(o);
        }
        return new JSONObject().put("items", out).toString();
    }

    /** Audio di un video: {url, ua, mime, title, uploader, duration, thumb} */
    public static String audio(String id) throws Exception {
        StreamExtractor ex = yt().getStreamExtractor("https://www.youtube.com/watch?v=" + id);
        ex.fetchPage();
        AudioStream pick = null;
        int bestScore = -1;
        for (AudioStream a : ex.getAudioStreams()) {
            if (!a.isUrl() || a.getDeliveryMethod() != DeliveryMethod.PROGRESSIVE_HTTP) continue;
            // traccia doppiata: preferisci quella originale
            String tt = a.getAudioTrackType() == null ? "" : a.getAudioTrackType().name();
            int score = Math.max(0, a.getAverageBitrate()) / 1000;
            if (a.getFormat() == MediaFormat.M4A) score += 1000;           // AAC: il piu' compatibile
            if (tt.equals("ORIGINAL") || tt.isEmpty()) score += 5000;
            if (score > bestScore) { bestScore = score; pick = a; }
        }
        if (pick == null) throw new IOException("Nessun audio disponibile per questo video");
        String url = pick.getContent();
        JSONObject r = new JSONObject();
        r.put("url", url);
        r.put("ua", YoutubeParsingHelper.isVisionOsStreamingUrl(url) ? YoutubeParsingHelper.getVisionOsUserAgent(null) : BROWSER_UA);
        r.put("mime", pick.getFormat() == null ? "audio/mp4" : pick.getFormat().getMimeType());
        r.put("title", ex.getName());
        r.put("uploader", ex.getUploaderName() == null ? "" : ex.getUploaderName());
        r.put("duration", ex.getLength());
        r.put("thumb", best(ex.getThumbnails()));
        return r.toString();
    }

    /** Video di una playlist YouTube: [{url, title, dur, uploader, uploaderUrl, thumb}] */
    public static String playlist(String url, int max) throws Exception {
        StreamingService s = yt();
        PlaylistExtractor ex = s.getPlaylistExtractor(s.getPlaylistLHFactory().fromUrl(url));
        ex.fetchPage();
        JSONArray items = new JSONArray();
        ListExtractor.InfoItemsPage<StreamInfoItem> page = ex.getInitialPage();
        while (true) {
            for (StreamInfoItem v : page.getItems()) {
                String thumb = v.getThumbnails() == null || v.getThumbnails().isEmpty() ? "" : v.getThumbnails().get(v.getThumbnails().size() - 1).getUrl();
                items.put(new JSONObject().put("url", v.getUrl()).put("title", v.getName() == null ? "" : v.getName()).put("dur", v.getDuration())
                        .put("uploader", v.getUploaderName() == null ? "" : v.getUploaderName()).put("uploaderUrl", v.getUploaderUrl() == null ? "" : v.getUploaderUrl()).put("thumb", thumb));
                if (items.length() >= max) return items.toString();
            }
            if (!page.hasNextPage()) break;
            Page next = page.getNextPage();
            page = ex.getPage(next);
        }
        return items.toString();
    }

    /** Downloader di NewPipe basato su HttpURLConnection (niente OkHttp). */
    static final class Dl extends Downloader {
        @Override
        public Response execute(Request req) throws IOException, ReCaptchaException {
            String target = req.url();
            for (int hop = 0; hop < 6; hop++) {
                HttpURLConnection c = (HttpURLConnection) new URL(target).openConnection();
                c.setInstanceFollowRedirects(false);
                c.setConnectTimeout(15000);
                c.setReadTimeout(30000);
                c.setRequestMethod(req.httpMethod());
                c.setRequestProperty("User-Agent", BROWSER_UA);
                c.setRequestProperty("Accept-Encoding", "gzip");
                for (Map.Entry<String, List<String>> h : req.headers().entrySet()) {
                    boolean first = true;
                    for (String v : h.getValue()) {
                        if (first) c.setRequestProperty(h.getKey(), v); else c.addRequestProperty(h.getKey(), v);
                        first = false;
                    }
                }
                byte[] data = req.dataToSend();
                if (data != null) {
                    c.setDoOutput(true);
                    c.setFixedLengthStreamingMode(data.length);
                    OutputStream os = c.getOutputStream();
                    os.write(data);
                    os.close();
                }
                int code = c.getResponseCode();
                if (code >= 300 && code < 400 && c.getHeaderField("Location") != null) {
                    target = new URL(new URL(target), c.getHeaderField("Location")).toString();
                    c.disconnect();
                    continue;
                }
                if (code == 429) {
                    c.disconnect();
                    throw new ReCaptchaException("YouTube chiede un captcha (troppe richieste)", target);
                }
                InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
                String body = "";
                if (in != null) {
                    if ("gzip".equalsIgnoreCase(c.getContentEncoding())) in = new GZIPInputStream(in);
                    ByteArrayOutputStream bo = new ByteArrayOutputStream();
                    byte[] buf = new byte[16384];
                    int n;
                    while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
                    in.close();
                    body = bo.toString("UTF-8");
                }
                Map<String, List<String>> hs = new HashMap<>();
                for (Map.Entry<String, List<String>> e : c.getHeaderFields().entrySet())
                    if (e.getKey() != null) hs.put(e.getKey(), new ArrayList<>(e.getValue()));
                Response r = new Response(code, c.getResponseMessage(), Collections.unmodifiableMap(hs), body, target);
                c.disconnect();
                return r;
            }
            throw new IOException("Troppi reindirizzamenti");
        }
    }
}
