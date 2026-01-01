const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

// Mock profiles storage
const profiles = new Map();

// Initial profiles
const initialProfile = {
  id: uuidv4(),
  phone: "9999999999",
  name: "Rajesh Kumar",
  email: "rajesh@farmer.com",
  farmName: "Green Valley Farm",
  location: "Maharashtra",
  experience: "10 years",
  specialties: ["Vegetables", "Organic Farming"],
  rating: 4.8,
  reviews: 125,
  avatar: "/farmer-avatar.jpg",
  bio: "Dedicated farmer producing fresh organic vegetables",
};

profiles.set("9999999999", initialProfile);

// Get profile by phone
router.get("/:phone", (req, res) => {
  const { phone } = req.params;
  const profile = profiles.get(phone);

  if (!profile) {
    return res.status(404).json({ error: "Profile not found" });
  }

  res.json(profile);
});

// Update profile
router.put("/:phone", (req, res) => {
  const { phone } = req.params;
  const { name, email, farmName, location, experience, specialties, bio } =
    req.body;

  let profile = profiles.get(phone);
  if (!profile) {
    profile = {
      id: uuidv4(),
      phone,
      name: "New Farmer",
      email: null,
      farmName: null,
      location: null,
      experience: null,
      specialties: [],
      rating: 0,
      reviews: 0,
      avatar: "/default-avatar.jpg",
      bio: null,
    };
  }

  const updatedProfile = {
    ...profile,
    name: name || profile.name,
    email: email || profile.email,
    farmName: farmName || profile.farmName,
    location: location || profile.location,
    experience: experience || profile.experience,
    specialties: specialties || profile.specialties,
    bio: bio || profile.bio,
  };

  profiles.set(phone, updatedProfile);

  res.json({
    success: true,
    message: "Profile updated successfully",
    profile: updatedProfile,
  });
});

module.exports = router;
