"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { headingClass } from "@/components/media-resources/shared";
import { faqTopics } from "./faqs";

const ALL_TOPICS = "All topics";
const topicFilters = [ALL_TOPICS, ...faqTopics.map((topic) => topic.title)];

/** Searchable, topic-filtered list of questions. */
export default function FaqBrowser() {
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState(ALL_TOPICS);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const baseId = useId();

  const search = query.trim().toLowerCase();
  const visibleTopics = faqTopics
    .filter((topic) => activeTopic === ALL_TOPICS || topic.title === activeTopic)
    .map((topic) => ({
      ...topic,
      items: topic.items.filter((item) => `${item.q} ${item.a}`.toLowerCase().includes(search)),
    }))
    .filter((topic) => topic.items.length > 0);
  const count = visibleTopics.reduce((total, topic) => total + topic.items.length, 0);

  return (
    <>
      <div role="search">
        <label htmlFor={`${baseId}-search`} className="block text-[17px] font-semibold leading-[27.2px] text-[#1B1830]">
          Search questions
        </label>
        <div className="mt-[8px] flex gap-[8px]">
          <input
            id={`${baseId}-search`}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. Zoiko Rides"
            autoComplete="off"
            className="h-[44px] w-full min-w-0 max-w-[383px] rounded-[8px] border border-[#E1E0E6] bg-[#FFFFFF] px-[14px] text-[16px] text-[#1B1830] placeholder:text-[#757575]"
          />
          <button
            type="button"
            onClick={() => setQuery("")}
            className="h-[44px] w-[88px] shrink-0 cursor-pointer rounded-[8px] border-[1.5px] border-[#3A2E68] bg-[#FFFFFF] text-[15px] font-semibold leading-[24px] text-[#3A2E68]"
          >
            Clear
          </button>
        </div>

        <div role="group" aria-label="Filter by topic" className="mt-[24px] flex flex-wrap gap-[8px]">
          {topicFilters.map((topic) => {
            const isActive = topic === activeTopic;
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTopic(topic)}
                className={`cursor-pointer rounded-full border px-[16px] py-[5px] text-[14px] font-normal leading-[22.4px] ${
                  isActive
                    ? "border-[#EA580C] bg-[#EA580C] text-[#FFFFFF]"
                    : "border-[#E1E0E6] bg-[#FFFFFF] text-[#000000]"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" className="mt-[20px] text-[15px] font-normal leading-[24px] text-[#56536A]">
        {count} {count === 1 ? "question" : "questions"}
      </p>

      <div className="mt-[32px] flex flex-col gap-[56px]">
        {visibleTopics.map((topic) => (
          <section key={topic.title} aria-label={topic.title}>
            <h2 className={headingClass}>{topic.title}</h2>
            <div className="mt-[24px] border-t border-[#E1E0E6]">
              {topic.items.map((item) => {
                const isOpen = openQuestion === item.q;
                const panelId = `${baseId}-${item.q.replace(/\W+/g, "-")}`;
                return (
                  <div key={item.q} className="border-b border-[#E1E0E6]">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-[20px] text-left text-[17px] font-semibold leading-[20.75px] text-[#1B1830]"
                      >
                        <span>{item.q}</span>
                        <Image
                          src="/images/frequently-asked-questions/plus-icon.svg"
                          alt=""
                          width={20}
                          height={20}
                          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      inert={!isOpen}
                      className="grid overflow-hidden transition-all duration-300 ease-in-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-3xl pb-[20px] text-[15px] leading-[24px] text-[#56536A]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
