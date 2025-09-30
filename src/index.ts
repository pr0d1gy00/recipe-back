import express from "express";
import cors from "cors";
import ingredientRoutes from "./routes/ingredients.routes";
import CategoriesRoutes from "./routes/category.routes";
import UnitRoutes from "./routes/unit.routes";
import RecipesRoutes from "./routes/recipes.routes";
import PurchasesRoutes from "./routes/purcharses.routes";
const app = express();
const port = process.env.PORT || 3000;
const FRONTEND = process.env.FROTEND_URL || "http://localhost:5173";


app.use(
	cors({
		origin: FRONTEND,
		credentials: true,
		methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
		allowedHeaders: ["Content-Type", "Authorization", "Accept"],
	})
);
app.use(express.json());
app.use("/recipebook", ingredientRoutes);
app.use("/recipebook", CategoriesRoutes);
app.use("/recipebook", UnitRoutes);
app.use("/recipebook", RecipesRoutes);
app.use("/recipebook", PurchasesRoutes);
app.get("/", (req, res) => {
	res.send("Server is already running");
});

app.listen(port, () => {
	console.log(`Server is running on port ${port}`);

});
