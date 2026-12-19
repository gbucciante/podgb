package org.schabi.newpipe.extractor.subscription;

import java.io.Serializable;

public final class SubscriptionItem implements Serializable {
    // PodGB: record riscritto come classe
    private final int serviceId;
    private final String url;
    private final String name;
    public SubscriptionItem(final int serviceId, final String url, final String name) {
        this.serviceId = serviceId; this.url = url; this.name = name;
    }
    public int serviceId() { return serviceId; }
    public String url() { return url; }
    public String name() { return name; }
    @Override public boolean equals(final Object o) {
        if (!(o instanceof SubscriptionItem)) { return false; }
        final SubscriptionItem x = (SubscriptionItem) o;
        return serviceId == x.serviceId && java.util.Objects.equals(url, x.url) && java.util.Objects.equals(name, x.name);
    }
    @Override public int hashCode() { return java.util.Objects.hash(serviceId, url, name); }
    @Override public String toString() { return "SubscriptionItem[" + serviceId + ", " + url + ", " + name + "]"; }

    public static final SubscriptionItem INVALID =
            new SubscriptionItem(Integer.MIN_VALUE, "Invalid", "Invalid");
}
