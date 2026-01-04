
const shiftTemplate = (data) => {
  
  const title = data.title;
  let message = "";
  let type = data.status === "approved" ? "normal" : "alert";

  if (data.status === "approved") {
    message = `Hi ${data.receiver.name || data.receiver.id.firstName}, your shift change request has been approved by - ${data.sender.name}.`;
  } else if (data.status === "rejected") {
    message = `Hi ${data.receiver.name || data.receiver.id.firstName}, your shift change request has been rejected by - ${data.sender.name}.`;
  } else {
    message = `Hi ${data.receiver.name || data.receiver.id.firstName}, your shift change request has been updated by - ${data.sender.name}.`;
  }

  return {
    title,
    message,
    type,
  };
};

const generateNotification = (data) => {
  if (data.module == "shiftChangeRequest") {
    const template = shiftTemplate(data);
    return template;
  } else {
    return null;
  }
};

module.exports = generateNotification;
