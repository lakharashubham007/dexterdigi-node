const {Prices} = require("../models");

// Create a new price
const createPrice = async (req, res) => {
  try {
    const price = new Prices(req.body);
    const savedPrice = await price.save();
    res.status(201).json({message:"Price Created Successfully",data:savedPrice,success:true});
  } catch (error) {
    res.status(500).json({ error: "Error creating price", details: error.message });
  }
};

// Get all prices
const getAllPrices = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = "", search = "" } = req.query;

    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sort,
      search,
    };
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } }, // Example: Searching by name (case insensitive)
        { description: { $regex: search, $options: "i" } }, // Example: Searching by description
      ];
    }
      // Handle sorting; default to sorting by creation date
  const sortOptions = sort ? { [sort]: 1 } : { createdAt: -1 };

  // Pagination: skip and limit
  const skip = (page - 1) * limit;
    const prices = await Prices.find(query).sort(sortOptions).skip(skip).limit(limit);
    const total = await Prices.countDocuments(query);
    res.status(200).json({data:{
      prices,
       total,
      page,
      totalPages: Math.ceil(total / limit),},success:true,message:"Prices fetched successfully"});
  } catch (error) {
    res.status(500).json({ error: "Error fetching prices", details: error.message });
  }
};

// Get price by ID
const getPriceById = async (req, res) => {
  try {
    const price = await Prices.findById(req.params.id);
    if (!price) {
      return res.status(404).json({ error: "Price not found" });
    }
    res.status(200).json({data:price,success:true,message:"Price fetched successfully"});
  } catch (error) {
    res.status(500).json({ error: "Error fetching price", details: error.message });
  }
};

// Update a price
const updatePrice = async (req, res) => {
  try {
    const updatedPrice = await Prices.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedPrice) {
      return res.status(404).json({ error: "Price not found" });
    }
    res.status(200).json({data:updatedPrice,success:true,message:"Updated successfully"});
  } catch (error) {
    res.status(500).json({ error: "Error updating price", details: error.message });
  }
};

// Delete a price
const deletePrice = async (req, res) => {
  try {
    const deletedPrice = await Prices.findByIdAndDelete(req.params.id);
    if (!deletedPrice) {
      return res.status(404).json({ error: "Price not found" });
    }
    res.status(200).json({ message: "Price deleted successfully",success:true });
  } catch (error) {
    res.status(500).json({ error: "Error deleting price", details: error.message });
  }
};

// Update status of a price
const updateStatus = async (req, res) => {
  try {
    const price = await Prices.findById(req.params.id);
    if (!price) {
      return res.status(404).json({ error: "Price not found" });
    }
    price.is_active = !price.is_active; // Toggle the offer status
    await price.save();
    res.status(200).json({data:price,success:true,message:"Price status Updated successfully"});
  } catch (error) {
    res.status(500).json({ error: "Error updating price status", details: error.message });
  }
};
module.exports={
    createPrice,
    getAllPrices,
    updateStatus,
    deletePrice,
    updatePrice,
    getPriceById
}