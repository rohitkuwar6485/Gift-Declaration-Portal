import express from "express";
import { complianceApproveGift, createGift, getAllGifts, getMyGifts, getPendingForCompliance, getPendingForHOD, getPendingForHR, hodApproveGift, hrApproveGift } from "../controllers/giftDeclarationController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

//--------------POST REQUEST
router.post("/", protect, authorizeRoles("Employee"), createGift); // Employee creates gift


//-------GET REQUEST

router.get("/my-gifts", protect, authorizeRoles("Employee"), getMyGifts);        // Employee view his gifts
router.get("/hr/pending", protect, authorizeRoles("HR"), getPendingForHR);      //  HR View Pending Declarations
router.get("/hod/pending", protect, authorizeRoles("HOD"), getPendingForHOD);   //HOD View Pending Gifts
router.get("/compliance/pending", protect, authorizeRoles("Compliance Officer"), getPendingForCompliance);  //Compilance officer View Pending Gifts
// Admin view all gifts
router.get("/", protect, authorizeRoles("HR","HOD","Compliance Officer"), getAllGifts);

//-----PUT Request
router.put("/hr-approval/:id", protect, authorizeRoles("HR"), hrApproveGift);                                    //HR Approve or  Reject API
router.put("/hod-approval/:id", protect, authorizeRoles("HOD"), hodApproveGift);                                //HOD Approve / Reject
router.put("/compliance-approval/:id", protect, authorizeRoles("Compliance Officer"), complianceApproveGift); //Compliance Final Approve / Reject


export default router;