import { useEffect } from "react";
import axios from "axios";

const SeedCategories = () => {
  useEffect(() => {
    const seed = async () => {
      const token = localStorage.getItem("token"); // admin token
      if (!token) return;

      try {
        const categories = ["Technology", "Lifestyle"];
        for (let name of categories) {
          await axios.post(
            "http://localhost:5000/api/categories",
            { name },
            { headers: { Authorization: `Bearer ${token}` } }
          ).catch(err => {
            if (err.response?.status === 500) {
              console.log(`Category "${name}" may already exist`);
            } else {
              throw err;
            }
          });
        }

        console.log("✅ Categories seeded successfully!");
      } catch (err) {
        console.error("Error seeding categories:", err);
      }
    };

    seed();
  }, []);

  return null;
};

export default SeedCategories; // ✅ Make sure this line exists
