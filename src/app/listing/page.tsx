// src/app/listing/page.tsx

import PgList from "../../../components/pglist";

// This is a SERVER component (no "use client")
export default function ListingPage() {
    // Don't touch searchParams here
    return <PgList />;
}
