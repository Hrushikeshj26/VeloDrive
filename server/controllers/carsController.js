import Cars from "../models/Cars.js";

export const createCar = async (req, res) => {
  try {
    const car = await Cars.create(req.body);
    res.status(200).json({ success: true, data: car });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};
