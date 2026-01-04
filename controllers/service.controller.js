const { serviceService } = require("../services");

// Create a new service
async function createService(req, res) {
  try {
    const image = req.files.image ? req.files.image[0].filename : null; // Single image
    const gallery = req.files.gallery
      ? req.files.gallery.map((file) => file.filename)
      : []; // Multiple gallery images
      const data = {
        ...req.body,
        image,
        gallery,
      };
      console.log( data, "---------------      gallery,gallery---------------");
    const requiredField=["name","description","short_description","info_1","info_2","category"]
    for (const field of requiredField) {
      if (!req.body[field]) {
        return res.status(400).json({ error: `${field} is required` });
      }
    }
    const service = await serviceService.createService(data);
    res
      .status(201)
      .json({ message: "Service created successfully", data: service ,success:true});
  } catch (error) {
    if (error.name === "ValidationError") {
      // Extract validation errors and format them
      const validationErrors = Object.keys(error.errors).reduce((acc, key) => {
        acc[key] = error.errors[key].message;
        return acc;
      }, {});

      // Send a 400 Bad Request response with validation details
      res.status(400).json({
        message: "Validation failed",
        errors: validationErrors,
        success: false,
      });
    } else {
      // Handle other errors
      res
        .status(error.status || 500)
        .json({ message: error.message || "Internal server error",success:false });
    }
  }
}

// Get all services
async function getAllServices(req, res) {
  try {
    const { page = 1, limit = 10, sort = "", search = "" } = req.query;

    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sort,
      search,
    };

    const services = await serviceService.getAllServices(options);
    res.status(200).json({ data: services });
  } catch (error) {
    res.status(500).json({ message: "Internal server error",success:false });
  }
}

// Get service by ID
async function getServiceById(req, res) {
  try {
    const service = await serviceService.getServiceById(req.params.id);
    res.status(200).json({ data: service ,success:true});
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error" ,success:false});
  }
}

// Update a service
async function updateService(req, res) {
  try {

    const image = req.files?.image ? req.files.image[0].filename : null;

  // Handle gallery images
  const gallery = Array.isArray(req.files?.gallery)
    ? req.files.gallery.map((file) => file.filename)
    : [];

  let data = req.body;
  // Ensure req.body.gallery is an array before merging
  if (Array.isArray(req?.body?.gallery)) {
    data = { ...data, gallery: [...req.body.gallery, ...gallery] };
  } else if (gallery.length > 0) {
    data = { ...data, gallery };
  }

  if (image) {
    data = { ...data, image };
  }
    const service = await serviceService.updateService(req.params.id, data);
    res
      .status(200)
      .json({ message: "Service updated successfully", data: service ,success:true});
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error",success:false });
  }
}

// Delete a service
async function deleteService(req, res) {
  try {
    await serviceService.deleteService(req.params.id);
    res.status(200).json({ message: "Service deleted successfully" ,success:true});
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error",success:false });
  }
}
// Active a service
async function updateStatus(req, res) {
  try {
    await serviceService.updateStatus(req.params.id);
    res.status(200).json({ message: "Staus Updated successfully" ,success:true});
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || "Internal server error",success:false });
  }
}

module.exports = {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
  updateStatus
};
