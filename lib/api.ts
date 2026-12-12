"use server";

import type { Note, NoteDraft, NoteTag } from "@/types/note";
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
export interface FetchNotesParams {
  page: number;
  perPage?: number;
  search?: string;
  tag?: NoteTag | "all";
}
import axios from "axios";
const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    Authorization:
      "Bearer " +
      (process.env.NOTEHUB_TOKEN ?? process.env.NEXT_PUBLIC_NOTEHUB_TOKEN),
  },
});
export async function fetchNotes({
  page,
  perPage = 12,
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      search: search || undefined,
      ...(tag && tag !== "all" ? { tag } : {}),
    },
  });
  return data;
}
export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>("/notes/" + encodeURIComponent(id), {});
  return data;
}
export async function createNote(note: NoteDraft): Promise<Note> {
  return (await api.post<Note>("/notes", note)).data;
}
export async function deleteNote(id: string): Promise<Note> {
  return (await api.delete<Note>("/notes/" + encodeURIComponent(id))).data;
}
