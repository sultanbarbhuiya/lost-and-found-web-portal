const Item = require("../models/Item");
const Claim = require("../models/Claim");

const maskName = (name) => {
  return "xxxxx" + name.slice(-3);
};

const createItem = async (req, res) => {
  try {

    const {
      title,
      description,
      category,
      type,
      location
    } = req.body;

    const newItem = new Item({
        title,
        description,
        category,
        type,
        location,
        image: req.file ? req.file.filename : "",
        user: "6a04009b5f1dc55e82eb5b1f"
    });

    await newItem.save();

    res.status(201).json({
      message: "Item posted successfully",
      item: newItem
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getItems = async (req, res) => {
  try {

    const items = await Item.find({
      status: {
        $in: ["approved", "completed"]
      }
    }).populate("user", "name");

    const maskedItems = items.map(item => ({
        ...item._doc,
        user: item.user
            ? maskName(item.user.name)
            : "Unknown"
    }));

    res.status(200).json(maskedItems);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getPendingItems = async (req, res) => {
  try {

    const items = await Item.find({
      status: "pending"
    });

    res.status(200).json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getApprovedItems = async (req, res) => {

  try {

    const items = await Item.find({
      status: {
        $in: ["approved", "completed"]
      }
    })

    res.status(200).json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getRejectedItems = async (req, res) => {

  try {

    const items = await Item.find({
      status: "rejected"
    });

    res.status(200).json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const approveItem = async (req, res) => {
  try {

    const { id } = req.params;

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      {
        status: "approved"
      },
      {
        new: true
      }
    );

    res.status(200).json({
      message: "Item approved",
      item: updatedItem
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const rejectItem = async (req, res) => {

  try {

    const { id } = req.params;

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      {
        status: "rejected"
      },
      {
        new: true
      }
    );

    res.status(200).json({
      message: "Item rejected",
      item: updatedItem
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const completeItem = async (req, res) => {
  try {

    const { id } = req.params;

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      {
        status: "completed"
      },
      {
        new: true
      }
    );

    await Claim.deleteMany({
      item: id
    });

    res.status(200).json({
      message: "Item marked as completed",
      item: updatedItem
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  createItem,
  getItems,
  getPendingItems,
  getApprovedItems,
  getRejectedItems,
  approveItem,
  rejectItem,
  completeItem
};