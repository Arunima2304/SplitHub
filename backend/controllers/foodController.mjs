import FoodGroup from "../models/FoodGroup.mjs";

// POST /api/food/create
export const createFoodGroup = async (req, res) => {
  try {
    const group = await FoodGroup.create({
      creatorId: req.user,
      restaurant: req.body.restaurant,
      members: [req.user],
      totalAmount: 0
    });
    res.status(201).json(group);
  } catch (error) {
    res.status(400).json({ error: "Error creating food group" });
  }
};

// GET /api/food/:id (NEWLY ADDED FOR FRONTEND)
export const getGroupDetails = async (req, res) => {
    try {
        const group = await FoodGroup.findById(req.params.id)
            .populate("creatorId", "name email")
            .populate("members", "name email")
            .populate("items.addedBy", "name");

        if (!group) {
            return res.status(404).json({ error: "Food group not found" });
        }
        res.json(group);
    } catch (error) {
        res.status(500).json({ error: "Server error fetching group" });
    }
};

// POST /api/food/addItem/:id
export const addItem = async (req, res) => {
  try {
    const group = await FoodGroup.findById(req.params.id);

    if (!group) return res.status(404).json({ error: "Group not found" });
    // Optional: Only members can add items
    // if (!group.members.includes(req.user)) return res.status(403).json({ error: "Must be a group member to add items." });

    group.items.push({
      name: req.body.name,
      price: req.body.price,
      addedBy: req.user
    });

    group.totalAmount += req.body.price;

    await group.save();
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: "Error adding item" });
  }
};

// POST /api/food/join/:id
export const joinGroup = async (req, res) => {
  try {
    const group = await FoodGroup.findById(req.params.id);

    if (!group) return res.status(404).json({ error: "Group not found" });
    
    // Check if user is already a member
    if (group.members.includes(req.user)) {
        return res.status(400).json({ error: "You are already a member of this group" });
    }

    group.members.push(req.user);

    await group.save();
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: "Error joining group" });
  }
};