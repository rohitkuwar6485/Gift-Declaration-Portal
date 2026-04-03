import GiftDeclaration from "../models/giftDeclarationModel.js";

//-------------Creates a Gift
export const createGift = async (req, res) => {
    try {

        const { giftName, giftValue, occasion, description, date } = req.body;

        if (!giftName || !giftValue || !occasion || !date) {
            return res.status(400).json({ message: "Please fill required fields" });
        }

        let hrApproval = "Pending";
        let hodApproval = "Pending";
        let complianceApproval = "Pending";

        if (giftValue < 10000) {
            hodApproval = "N/A";
            complianceApproval = "N/A";
        }
        else if (giftValue >= 10000 && giftValue <= 50000) {
            complianceApproval = "N/A";
        }

        const gift = await GiftDeclaration.create({
            employee: req.user.id,
            giftName,
            giftValue,
            occasion,
            description,
            date,
            hrApproval,
            hodApproval,
            complianceApproval
        });

        res.status(201).json({ message: "Gift declaration submitted", gift });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


//------------Get All Employee Gift Details
export const getMyGifts = async (req, res) => {
    try {

        const gifts = await GiftDeclaration.find({ employee: req.user.id })
            .populate("employee", "employeeId name");

        res.status(200).json(gifts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


//------------HR View Pending Declarations
export const getPendingForHR = async (req, res) => {
    try {

        const gifts = await GiftDeclaration.find({ hrApproval: "Pending" })
            .populate("employee", "employeeId name");

        res.status(200).json(gifts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//-------------HR Approve / Reject
export const hrApproveGift = async (req, res) => {
    try {

        const { decision, comment } = req.body; // Approved or Rejected

        const gift = await GiftDeclaration.findById(req.params.id);

        if (!gift) {
            return res.status(404).json({ message: "Gift declaration not found" });
        }

        gift.hrApproval = decision;
        gift.hrComment = comment;

        if (decision === "Rejected") {
            gift.status = "Rejected";
            gift.hodApproval = "N/A";
            gift.complianceApproval = "N/A";
        } else if (gift.giftValue < 10000) {
            gift.status = "Approved";   // process finished
            gift.hodApproval = "N/A";
            gift.complianceApproval = "N/A";
        }
        else {
            gift.status = "Pending";
        }

        await gift.save();

        res.status(200).json({ message: "HR decision saved", gift });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//-----HOD View Pending Gifts
export const getPendingForHOD = async (req, res) => {
    try {

        const gifts = await GiftDeclaration.find({
            hrApproval: "Approved",
            hodApproval: "Pending"
        }).populate("employee", "employeeId name");

        res.status(200).json(gifts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//-------HOD Approve / Reject
export const hodApproveGift = async (req, res) => {
    try {

        const { decision, comment } = req.body; // Approved or Rejected

        const gift = await GiftDeclaration.findById(req.params.id);

        if (!gift) {
            return res.status(404).json({ message: "Gift declaration not found" });
        }

        gift.hodApproval = decision;
        gift.hodComment = comment;

        if (decision === "Rejected") {
            gift.status = "Rejected";
            gift.complianceApproval = "N/A";
        } else if (gift.giftValue <= 50000) {
            gift.status = "Approved";   // process finished
            gift.complianceApproval = "N/A";
        }
        else {
            gift.status = "Pending";  //go to Compilance officer
        }

        await gift.save();

        res.status(200).json({ message: "HOD decision saved", gift });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


//-----Compilance officer View Pending Gifts
export const getPendingForCompliance = async (req, res) => {
    try {

        const gifts = await GiftDeclaration.find({
            hrApproval: "Approved",
            hodApproval: "Approved",
            complianceApproval: "Pending"
        }).populate("employee", "employeeId name");

        res.status(200).json(gifts);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//-------Compliance Final Approve / Reject
export const complianceApproveGift = async (req, res) => {
    try {

        const { decision, comment } = req.body;

        const gift = await GiftDeclaration.findById(req.params.id);

        if (!gift) {
            return res.status(404).json({ message: "Gift declaration not found" });
        }

        gift.complianceApproval = decision;
        gift.complianceComment = comment;

        if (decision === "Rejected") {
            gift.status = "Rejected";
        } else {
            gift.status = "Approved";
        }

        await gift.save();

        res.status(200).json({ message: "Compliance decision saved", gift });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get all gift declarations (Admin view)
export const getAllGifts = async (req, res) => {
  try {

    const gifts = await GiftDeclaration.find()
      .populate("employee", "employeeId name department designation");

    res.status(200).json(gifts);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};