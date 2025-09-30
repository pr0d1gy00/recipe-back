import { Request,Response } from "express";
import { getAllUnits,getUnitById,createUnit,deleteUnit,updateUnit} from "../services/unit.services";

export const fetchAllUnits = async (req: Request, res: Response) => {
	try {
		const units = await getAllUnits();
		res.status(200).json({
			status: 'Success',
			units
		});
	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });

	}
}
export const fetchUnitById = async (req: Request, res: Response) => {

	const id = parseInt(req.params.id);
	try {
		const unit = await getUnitById(id);
		if (unit) {
			res.status(200).json({
				status: 'Success',
				unit
			});

		} else {
			res.status(404).json({ message: "Unit not found" });
		}
	}
	catch (error) {

		res.status(500).json({ message: "Internal server error" });
	}
}
export const addUnit = async (req: Request, res: Response) => {
	const data: { name: string, abbreviation: string } = req.body;

	try {
		const newUnit = await createUnit(data);
		res.status(201).json({
			status: 'Success',
			data: newUnit
		});
	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
}
export const editUnit = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	const data: { id: number, name: string, abbreviation: string } = req.body;
	data.id = id;
	try {
		const updatedUnit = await updateUnit(data);
		if (updatedUnit) {
			res.status(200).json({
				status: 'Success',
				data: updatedUnit
			});
		} else {

			res.status(404).json({ message: "Unit not found" });
		}
	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });

	}
}
export const removeUnit = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id);
	try {
		const deletedUnit = await deleteUnit(id);
		if (deletedUnit) {

			res.status(200).json({
				status: 'Success',
				data: deletedUnit
			});
		}
		else {

			res.status(404).json({ message: "Unit not found" });
		}

	}
	catch (error) {
		res.status(500).json({ message: "Internal server error" });

	}

}
