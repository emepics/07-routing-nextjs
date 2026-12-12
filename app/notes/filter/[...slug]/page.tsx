import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
export const dynamic = "force-dynamic";
import NotesClient from "./Notes.client";
import { fetchNotes } from "@/lib/api";
import { tags } from "@/types/note";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string[] }> };
export default async function Notes({ params }: Props) {
  const { slug } = await params;
  const tag = tags.find((t) => t === slug[0]);
  if (slug.length !== 1 || (!tag && slug[0] !== "all")) notFound();
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () => fetchNotes({ page: 1, tag }),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient key={tag ?? "all"} tag={tag} />
    </HydrationBoundary>
  );
}
