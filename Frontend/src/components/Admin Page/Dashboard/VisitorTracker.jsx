import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { trackPageView } from "../../../services/visitorService";

function getOrCreateVisitorId(storage, key, prefix) {
    let visitorId = storage.getItem(key);
    if (!visitorId) {
        visitorId = `${prefix}_${crypto.randomUUID()}`;
        storage.setItem(key, visitorId);
    }

    return visitorId;
}

function visitorTracker() {
    const location = useLocation();
    const lastTackerKey = useRef(null);

    useEffect(() => {
        if (lastTackerKey.current === location.key) {
            return;
        }

        lastTackerKey.current = location.key;

        if (location.pathname === "/kaushik-musale" || location.pathname.startsWith("/kaushik-musale/")) {
            return;
        }

        const visitorId = getOrCreateVisitorId(localStorage, "visitorId", "visitor");
        const sessionId = getOrCreateVisitorId(sessionStorage, "sessionId", "session");
        const eventId = `event${crypto.randomUUID()}`;

        const eventData = { eventId, visitorId, sessionId, pagePath: location.pathname, };

        trackPageView(eventData).catch((error) => {
            console.log("Error: ", error);
        })
    }, [location.key, location.pathname]);

    return null;
};

export default visitorTracker;