"use server";
import { db } from "./db";
export async function JoinGroup(id, membername) {
  const session = db
    .prepare("SELECT * FROM SESSION_RESULT WHERE SessionID = ?")
    .get(id);
  if (!session) {
    return {
      success: false,
      message: "The study group is not found",
    };
  }
  const member = db
    .prepare(
      "SELECT * FROM SESSION_MEMBER WHERE SessionID = ? AND MemberName = ?",
    )
    .get(id, membername);
  if (member) {
    return {
      success: false,
      message: "You are in this group already.",
    };
  }
  const membercount = db
    .prepare("SELECT COUNT(*) AS count FROM SESSION_MEMBER WHERE SessionID = ?")
    .get(id);
  if (membercount.count >= session.Capacity) {
    return {
      success: false,
      message: "The study group is full.",
    };
  }
  db.prepare(
    "INSERT INTO SESSION_MEMBER (SessionID, MemberName) VALUES (?, ?)",
  ).run(id, membername);
  return {
    success: true,
    message: "You have successfully joined the study group!",
  };
}
