"use client";
import React, { useState, useEffect, useCallback } from "react";
import { TextFlippingBoard } from "../components/ui/text-flipping-board";

const MESSAGES = [
  "STAY HUNGRY \
STAY IN BED \
- STEVE JOBS",
  "What did you get done this week?",
  "I burned $20 \
for this shit.",
  "DONT WORRY \
BE HAPPY FFS.",
  "LADIES AND GENTLEMEN \
WELCOME TO F#!@# C!@$",
];

export function TextFlippingBoardDemo() {
  const [msgIdx, setMsgIdx] = useState(0);

  const next = useCallback(() => setMsgIdx((i) => (i + 1) % MESSAGES.length), []);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <div className="flex w-full flex-col items-center justify-center gap-8 py-20">
      <TextFlippingBoard text={MESSAGES[msgIdx]} />
    </div>
  );
}
