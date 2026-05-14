const Claim = require("../models/Claim");

const createClaim = async (req, res) => {
  try {

    const {
      item,
      claimantName,
      color,
      brand,
      uniqueMark
    } = req.body;

    const newClaim = new Claim({
      item,
      claimantName,

      answers: {
        color,
        brand,
        uniqueMark
      }
    });

    await newClaim.save();

    res.status(201).json({
      message: "Claim submitted successfully",
      claim: newClaim
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getClaims = async (req, res) => {
  try {

    const claims = await Claim.find()
      .populate("item", "title image");

    res.status(200).json(claims);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const approveClaim = async (req, res) => {
  try {

    const { id } = req.params;

    const updatedClaim = await Claim.findByIdAndUpdate(
      id,
      {
        status: "approved"
      },
      {
        new: true
      }
    );

    res.status(200).json({
      message: "Claim approved",
      claim: updatedClaim
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  createClaim,
  getClaims,
  approveClaim
};