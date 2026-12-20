import Cars from "../models/Cars.js";

export const createCar = async (req, res) => {
  try {
    const car = await Cars.create(req.body);
    res.status(200).json({ success: true, data: car });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const getCars = async (req, res) => {
  try {
    const cars = await Cars.find({});

    if (!cars) {
      res.status(404).json({ success: false, message: "Not Found!" });
    }
    res.status(200).json({ success: true, length: cars.length, data: cars });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const updateCar = async (req, res) => {
  try {
    const { id } = req.params;
    const updateCarData = await Cars.findByIdAndUpdate(id, req.body);
    if (!updateCarData) {
      res.status(404).json({ success: false, message: "Data Not Found!!!" });
    }

    res.status(200).json({ success: true, data: updateCarData });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};
