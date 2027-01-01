function getOrCreateVisitorId(storage, key, prefix) {
    let visitorId = storage.getItem(key);
    if (!visitorId) {
        visitorId = `${prefix}_${crypto.randomUUID()}`;
        storage.setItem(key, visitorId);
    }

    return visitorId;
}