import userModel from "../models/userModel.js";

export const getUserData = async (req, res) => {

    try {
        const userId = req.body.userId;

        if (!userId) {
            return res.json({ success: false, message: "No userId provided" });
        }

        const user = await userModel.findById(userId);

        if (!user) {

            return res.json({ success: false, message: "User not found" })
        }


        return res.json({
            success: true,
            userData: {
                name: user.name,
                isVerify: user.isAccountVerified
            }
        });
    } catch (error) {

        return res.json({ success: false, message: error.message })
    }

}