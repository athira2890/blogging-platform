import { useEffect } from "react";
import axios from "axios";

const SeedTags = () => {
  useEffect(() => {
    const seed = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      const tags = ["React", "Node.js", "JavaScript", "MongoDB"];
      for (let name of tags) {
        try {
          await axios.post(
            "http://localhost:5000/api/tags",
            { name },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          console.log(`Tag "${name}" seeded!`);
        } catch (err) {
          if (err.response?.status === 400) {
            console.log(`Tag "${name}" may already exist`);
          } else {
            console.error(err);
          }
        }
      }
    };
    seed();
  }, []);

  return null;
};

export default SeedTags;

