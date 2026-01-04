const { Log } = require("../models");
const {Admins} = require("../models");

const createLog = async ({
  userId,
  actionType,
  module,
  description,
  meta = {},
}) => {
  if (!userId || !actionType || !module || !description) {
    throw new Error(
      "Missing required log fields: userId, actionType, module, description"
    );
  }

  const log = new Log({
    userId,
    actionType,
    module,
    description,
    meta,
  });

  try {
    return await log.save();
  } catch (err) {
    console.error("Error creating log entry:", err);
    throw err;
  }
};

const getAllLogs = async (filter, options) => {
    try {
        const page = Number(options.page) || 1;
        const limit = Number(options.limit) || 20;
        const searchText = options.searchText;
        const sortField = options.sortField;
        const sortOrder = options.sortOrder;
        const skip = (page - 1) * limit;

        const finalFilter = { ...filter };

        if (searchText) {
            const searchRegex = new RegExp(searchText, 'i');

            const matchingAdmins = await Admins.find({
                $or: [
                    { firstName: searchRegex },
                    { lastName: searchRegex }
                ]
            }, '_id').lean();

            const matchingUserIds = matchingAdmins.map(admin => admin._id);

            if (matchingUserIds.length > 0) {
                if (!finalFilter.$or) {
                    finalFilter.$or = [];
                }
                finalFilter.$or.push({ userId: { $in: matchingUserIds } });
            }
        }

        const pipeline = [];

        if (Object.keys(finalFilter).length > 0) {
            pipeline.push({ $match: finalFilter });
        }

        pipeline.push({
            $lookup: {
                from: 'admins',
                localField: 'userId',
                foreignField: '_id',
                as: 'populatedAdmin'
            }
        });

        pipeline.push({
            $unwind: {
                path: '$populatedAdmin',
                preserveNullAndEmptyArrays: true
            }
        });

        const aggregationSort = {};
        if (sortField === 'userId.username') {
            aggregationSort['populatedAdmin.firstName'] = sortOrder === 'asc' ? 1 : -1;
        } else if (sortField) {
            if (sortField === 'userId') {
                aggregationSort['populatedAdmin._id'] = sortOrder === 'asc' ? 1 : -1;
            } else {
                aggregationSort[sortField] = sortOrder === 'asc' ? 1 : -1;
            }
        } else {
           aggregationSort.timestamp = -1;
        }
        pipeline.push({ $sort: aggregationSort });

         pipeline.push({
            $facet: {
                totalDocs: [{ $count: 'count' }],
                docs: [
                    { $skip: skip },
                    { $limit: limit },
                   {
                        $project: {
                            _id: 1,
                            actionType: 1,
                            description: 1,
                            module: 1,
                            meta: 1,
                            timestamp: 1,
                            userId: {
                                _id: '$populatedAdmin._id',
                                username: { $concat: ['$populatedAdmin.firstName', ' ', '$populatedAdmin.lastName'] }
                            }
                        }
                    }
                ]
            }
        });

        console.log("Aggregation Pipeline (log.service.js):", JSON.stringify(pipeline, null, 2));

        const aggregationResult = await Log.aggregate(pipeline);
        const result = aggregationResult[0];

        const docs = result.docs;
        const totalDocs = result.totalDocs.length > 0 ? result.totalDocs[0].count : 0;
        const totalPages = Math.ceil(totalDocs / limit);

        return {
            docs,
            totalDocs,
            page,
            totalPages,
            limit
        };

    } catch (err) {
        console.error("Error fetching logs (log.service.js):", err);
        throw err;
    }
};


const getLogById = async (id) => {
  try {
    const log = await Log.findById(id);
    if (!log) throw new Error("Log entry not found");
    return log;
  } catch (err) {
    console.error("Error fetching log by ID:", err);
    throw err;
  }
};

module.exports = {
  createLog,
  getAllLogs,
  getLogById,
};
