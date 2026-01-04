const { validationResult } = require('express-validator');
const { logsService } = require('../services');

async function createLog(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const log = await logsService.createLog(req.body);
    res.status(201).json({
      message: 'Log entry created successfully',
      data: log,
    });
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ message: error.message || 'Internal server error' });
  }
}

async function getLogs(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const {
        module,
        actionType,
        userId, 
        dateFrom,
        dateTo,
        searchText,
        page = 1, 
        limit = 20, 
        sortField, 
        sortOrder, 
    } = req.query;

    const filter = {};
    if (module) filter.module = module;
    if (actionType) filter.actionType = actionType;
    if (userId) filter.userId = userId;

    if (dateFrom || dateTo) {
        filter.timestamp = {};
        if (dateFrom) filter.timestamp.$gte = new Date(dateFrom);
        if (dateTo) filter.timestamp.$lte = new Date(dateTo);
    }

    if (searchText) {
        const searchRegex = new RegExp(searchText, 'i'); 
        filter.$or = [
            { module: searchRegex },
            { actionType: searchRegex },
            { description: searchRegex },
        ];
    }

    console.log("MongoDB Filter (log.controller.js):", JSON.stringify(filter));

    try {
        const result = await logsService.getAllLogs(filter, {
            page: Number(page),
            limit: Number(limit),
            sortField: sortField,  
            sortOrder: sortOrder,  
            searchText: searchText 
        });

        res.status(200).json({
            data: result.docs, 
            pagination: {
                totalDocs: result.totalDocs,
                page: result.page,
                totalPages: result.totalPages,
                limit: result.limit,
            },
        });
    } catch (err) {
        console.error("Get Logs Error (log.controller.js):", err); 
        res.status(err.status || 500).json({
            message: err.message || 'Internal server error',
        });
    }
}

module.exports = {
  createLog,
  getLogs,
};      
