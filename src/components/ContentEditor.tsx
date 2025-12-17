import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Save, Image as ImageIcon } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner@2.0.3";

interface ContentEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (content: SiteContent) => void;
  content: SiteContent | null;
}

export interface SiteContent {
  // Hero Section
  heroName: string;
  heroTagline: string;
  heroDescription: string;
  heroSpecialization: string;
  
  // About Me Section
  aboutProfileImage: string;
  aboutName: string;
  aboutTitle: string;
  aboutOverviewTitle: string;
  aboutOverviewContent: string;
  aboutYearsExperience: string;
  aboutProjectsCompleted: string;
  aboutClientSatisfaction: string;
  
  aboutBuildingTitle: string;
  aboutBuildingContent: string;
  
  aboutScriptingTitle: string;
  aboutScriptingContent: string;
  
  aboutCreativityTitle: string;
  aboutCreativityContent: string;
  
  aboutAchievementsTitle: string;
  aboutAchievementsContent: string;
  
  // Contact Section
  contactDiscord: string;
  contactEmail: string;
}

export const defaultContent: SiteContent = {
  heroName: "ItsMe_WoCool",
  heroTagline: "Roblox Builder & Developer",
  heroDescription: "Crafting immersive worlds and experiences in Roblox. Professional builds that bring your vision to life.",
  heroSpecialization: "Specialized in detailed environments & gameplay systems",
  
  aboutProfileImage: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&h=400&fit=crop",
  aboutName: "ItsMe_WoCool",
  aboutTitle: "Roblox Builder",
  aboutOverviewTitle: "About Me",
  aboutOverviewContent: "Hey! I'm ItsMe_WoCool, a passionate Roblox builder dedicated to creating immersive and visually stunning experiences. With years of experience in building and scripting, I transform ideas into reality. My work focuses on attention to detail, optimized performance, and creative design that pushes the boundaries of what's possible in Roblox.",
  aboutYearsExperience: "5+",
  aboutProjectsCompleted: "50+",
  aboutClientSatisfaction: "100%",
  
  aboutBuildingTitle: "Building & Design",
  aboutBuildingContent: "I specialize in creating detailed environments, from realistic cityscapes to fantasy worlds. My building style combines modern techniques with artistic vision, utilizing advanced lighting, terrain manipulation, and custom textures. I'm proficient in both Studio tools and external modeling software to deliver professional-grade builds.",
  
  aboutScriptingTitle: "Scripting & Systems",
  aboutScriptingContent: "Proficient in Lua scripting for Roblox, I develop complex gameplay systems, UI interactions, and optimization scripts. From creating smooth animations to implementing advanced game mechanics, I ensure every system is efficient, scalable, and bug-free. I also specialize in data management and server-client architecture.",
  
  aboutCreativityTitle: "Creative Process",
  aboutCreativityContent: "Every project starts with understanding the vision and goals. I brainstorm concepts, create mood boards, and develop prototypes to ensure alignment. My creative process involves iterative design, incorporating feedback, and refining details until perfection. I believe great builds tell a story and create memorable experiences.",
  
  aboutAchievementsTitle: "My Achievements",
  aboutAchievementsContent: "Successfully completed numerous high-profile commissions and collaborative projects. Known for delivering quality work on time and exceeding client expectations. Experienced in working with teams, managing large-scale builds, and mentoring aspiring builders. My portfolio showcases diverse projects ranging from showcases to full game environments.",
  
  contactDiscord: "itsme_wocool",
  contactEmail: "richeltom1810@gmail.com",
};

export function ContentEditor({ isOpen, onClose, onSave, content: initialContent }: ContentEditorProps) {
  const [content, setContent] = useState<SiteContent>(initialContent || defaultContent);
  const [activeSection, setActiveSection] = useState<"hero" | "about" | "contact">("hero");

  useEffect(() => {
    if (initialContent) {
      setContent(initialContent);
    }
  }, [initialContent]);

  const handleSave = () => {
    onSave(content);
  };

  const updateField = (field: keyof SiteContent, value: string) => {
    setContent({ ...content, [field]: value });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="w-full max-w-4xl max-h-[90vh] bg-card rounded-2xl border-2 border-primary/30 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10">
            <h2 className="text-2xl font-bold gradient-text">Edit Website Content</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Section Tabs */}
          <div className="flex gap-2 p-4 border-b border-primary/20 bg-card/50">
            <button
              onClick={() => setActiveSection("hero")}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeSection === "hero"
                  ? "bg-gradient-to-r from-primary to-accent text-black"
                  : "bg-card/40 hover:bg-card"
              }`}
            >
              Hero Section
            </button>
            <button
              onClick={() => setActiveSection("about")}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeSection === "about"
                  ? "bg-gradient-to-r from-primary to-accent text-black"
                  : "bg-card/40 hover:bg-card"
              }`}
            >
              About Me
            </button>
            <button
              onClick={() => setActiveSection("contact")}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeSection === "contact"
                  ? "bg-gradient-to-r from-primary to-accent text-black"
                  : "bg-card/40 hover:bg-card"
              }`}
            >
              Contact
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {activeSection === "hero" && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    value={content.heroName}
                    onChange={(e) => updateField("heroName", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tagline</label>
                  <input
                    type="text"
                    value={content.heroTagline}
                    onChange={(e) => updateField("heroTagline", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={content.heroDescription}
                    onChange={(e) => updateField("heroDescription", e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Specialization</label>
                  <input
                    type="text"
                    value={content.heroSpecialization}
                    onChange={(e) => updateField("heroSpecialization", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </>
            )}

            {activeSection === "about" && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Profile Image URL
                  </label>
                  <input
                    type="text"
                    value={content.aboutProfileImage}
                    onChange={(e) => updateField("aboutProfileImage", e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                  />
                  {content.aboutProfileImage && (
                    <img
                      src={content.aboutProfileImage}
                      alt="Preview"
                      className="mt-2 w-24 h-24 rounded-full object-cover border-2 border-primary/30"
                    />
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      value={content.aboutName}
                      onChange={(e) => updateField("aboutName", e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <input
                      type="text"
                      value={content.aboutTitle}
                      onChange={(e) => updateField("aboutTitle", e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="border-t border-primary/20 pt-4 mt-4">
                  <h3 className="font-bold mb-3 text-primary">Overview Tab</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">Tab Title</label>
                      <input
                        type="text"
                        value={content.aboutOverviewTitle}
                        onChange={(e) => updateField("aboutOverviewTitle", e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Content</label>
                      <textarea
                        value={content.aboutOverviewContent}
                        onChange={(e) => updateField("aboutOverviewContent", e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-sm font-medium mb-2">Years Experience</label>
                        <input
                          type="text"
                          value={content.aboutYearsExperience}
                          onChange={(e) => updateField("aboutYearsExperience", e.target.value)}
                          className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Projects Completed</label>
                        <input
                          type="text"
                          value={content.aboutProjectsCompleted}
                          onChange={(e) => updateField("aboutProjectsCompleted", e.target.value)}
                          className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Client Satisfaction</label>
                        <input
                          type="text"
                          value={content.aboutClientSatisfaction}
                          onChange={(e) => updateField("aboutClientSatisfaction", e.target.value)}
                          className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-primary/20 pt-4 mt-4">
                  <h3 className="font-bold mb-3 text-primary">Building Tab</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">Tab Title</label>
                      <input
                        type="text"
                        value={content.aboutBuildingTitle}
                        onChange={(e) => updateField("aboutBuildingTitle", e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Content</label>
                      <textarea
                        value={content.aboutBuildingContent}
                        onChange={(e) => updateField("aboutBuildingContent", e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-primary/20 pt-4 mt-4">
                  <h3 className="font-bold mb-3 text-primary">Scripting Tab</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">Tab Title</label>
                      <input
                        type="text"
                        value={content.aboutScriptingTitle}
                        onChange={(e) => updateField("aboutScriptingTitle", e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Content</label>
                      <textarea
                        value={content.aboutScriptingContent}
                        onChange={(e) => updateField("aboutScriptingContent", e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-primary/20 pt-4 mt-4">
                  <h3 className="font-bold mb-3 text-primary">Creative Vision Tab</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">Tab Title</label>
                      <input
                        type="text"
                        value={content.aboutCreativityTitle}
                        onChange={(e) => updateField("aboutCreativityTitle", e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Content</label>
                      <textarea
                        value={content.aboutCreativityContent}
                        onChange={(e) => updateField("aboutCreativityContent", e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-primary/20 pt-4 mt-4">
                  <h3 className="font-bold mb-3 text-primary">Achievements Tab</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">Tab Title</label>
                      <input
                        type="text"
                        value={content.aboutAchievementsTitle}
                        onChange={(e) => updateField("aboutAchievementsTitle", e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Content</label>
                      <textarea
                        value={content.aboutAchievementsContent}
                        onChange={(e) => updateField("aboutAchievementsContent", e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeSection === "contact" && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Discord Username</label>
                  <input
                    type="text"
                    value={content.contactDiscord}
                    onChange={(e) => updateField("contactDiscord", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    value={content.contactEmail}
                    onChange={(e) => updateField("contactEmail", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-primary/20 bg-card/50">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              className="gap-2 bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary"
              onClick={handleSave}
            >
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}