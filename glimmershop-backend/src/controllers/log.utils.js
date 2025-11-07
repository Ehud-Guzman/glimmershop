// src/controllers/log.utils.js
import Log from "../models/Logs.js";

export const logAction = async (actor, action, target = null, metadata = {}) => {
  try {
    await Log.create({
      action,
      actor: { id: actor._id, name: actor.name, email: actor.email },
      target: target ? { id: target._id, name: target.name, email: target.email } : null,
      metadata,
    });
  } catch (err) {
    console.error("Failed to log action:", err.message);
  }
};
