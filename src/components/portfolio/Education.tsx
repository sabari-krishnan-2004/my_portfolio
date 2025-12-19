import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Award } from "lucide-react";
import { education } from "@/data/portfolioData";

export const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 bg-secondary/30 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-2 text-center">
            <span className="text-primary italic">Education</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto rounded-full mb-12" />
        </motion.div>

        <div className="max-w-3xl mx-auto grid gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="bg-background rounded-xl p-6 shadow-sm border border-border hover:border-primary/30 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="p-3 rounded-xl bg-primary text-primary-foreground shrink-0">
                  <GraduationCap size={24} />
                </div>

                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <span className="text-sm text-primary font-medium">
                      {edu.duration}
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-muted-foreground mb-4 text-sm">
                    <span className="font-medium text-foreground">{edu.institution}</span>
                    <div className="hidden md:block">•</div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      {edu.location}
                    </div>
                    <div className="hidden md:block">•</div>
                    <span className="text-primary font-medium">GPA: {edu.gpa}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full bg-primary/10 text-primary"
                      >
                        <Award size={12} />
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
