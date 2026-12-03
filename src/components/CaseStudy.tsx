"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { CaseStudySection } from "@/data/projects";

interface CaseStudyProps {
  sections: CaseStudySection[];
  projectTitle: string;
}

export function CaseStudy({ sections, projectTitle }: CaseStudyProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="case-study-wrap">
      <button
        type="button"
        className="case-study-btn"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{open ? `Hide ${projectTitle} case study` : `Read ${projectTitle} case study (9 sections)`}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          style={{ display: "inline-flex" }}
        >
          <ChevronDown size={16} strokeWidth={1.7} aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="case-study-grid">
              {sections.map((sec) => (
                <div key={sec.number} className="case-study-item">
                  <span className="case-study-num">{sec.number}</span>
                  <h4>{sec.title}</h4>
                  <p>{sec.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
