export const getAdminProfile = async (req, res) => {
  try {
    const admin = {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    };
    res.json(admin);
  } catch (error) {
    console.error("Admin profile error:", error);
    res.status(500).json({ message: "Server error fetching profile" });
  }
};
