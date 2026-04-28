import Item from "../models/Item.js";

const normalizeString = (value) => {
  if (typeof value !== "string") return "";
  return value.trim();
};

const buildItemPayload = (body) => ({
  name: normalizeString(body.name),
  category: normalizeString(body.category),
  description: normalizeString(body.description),
  warrantyTerms: normalizeString(body.warrantyTerms),
  imageUrl: normalizeString(body.imageUrl),
  price: Number(body.price),
});

export const getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch items" });
  }
};

export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch item" });
  }
};

export const createItem = async (req, res) => {
  try {
    const payload = buildItemPayload(req.body);

    if (!payload.name || !payload.category || !payload.description) {
      return res.status(400).json({
        message: "Name, category, and description are required",
      });
    }

    if (Number.isNaN(payload.price)) {
      return res.status(400).json({ message: "Price must be a valid number" });
    }

    const newItem = await Item.create(payload);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({
      message: "Failed to create item",
      error: error.message,
    });
  }
};

export const updateItem = async (req, res) => {
  try {
    const payload = buildItemPayload(req.body);

    if (!payload.name || !payload.category || !payload.description) {
      return res.status(400).json({
        message: "Name, category, and description are required",
      });
    }

    if (Number.isNaN(payload.price)) {
      return res.status(400).json({ message: "Price must be a valid number" });
    }

    const updatedItem = await Item.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({
      message: "Failed to update item",
      error: error.message,
    });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete item" });
  }
};