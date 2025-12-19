import { motion, useInView } from "framer-motion";
import { SendEmailButton } from "@/components/ui/send-email-button";

// ... inside component

{/* Send Email Button */ }
<div className="flex justify-center mb-12">
  <SendEmailButton
    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}&su=Project inquiry&body=Hi, I would like to discuss...`}
    target="_blank"
    rel="noopener noreferrer"
    className="shadow-lg hover:shadow-xl"
  />
</div>
import { useRef, useState } from "react";
import { Mail, MapPin, Send, Github, Linkedin } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-2">
            Let's <span className="text-primary italic">Connect</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto rounded-full mb-8" />

          <p className="text-muted-foreground mb-10">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-secondary/50 rounded-2xl p-8 mb-8"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Mail size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">Email me at</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="font-medium hover:text-primary transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="hidden md:block w-px h-12 bg-border" />

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <MapPin size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">Based in</p>
                  <p className="font-medium">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Send Email Button */}
          <div className="flex justify-center mb-12">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}&su=Project inquiry&body=Hi, I would like to discuss...`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 transition-transform shadow-lg hover:shadow-xl"
            >
              <Send size={18} />
              Send Email
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-4"
          >
            <motion.a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Linkedin size={20} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
