const express = require("express");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const PORT = 5000;
const multer = require("multer");
const path = require("path");
const fs = require("fs");

app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
    console.log(req.body);
    res.send('Hello World!')
})


// -------------------- Database Connection --------------------
mongoose
    .connect("mongodb+srv://sreeharip:sreeharip@cluster0.l7ebgve.mongodb.net/db_votegram")
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
    });


// -------------------- File Upload Setup --------------------
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = "./public/uploads";
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });

// -------------------- Schemas & Models --------------------

// District schema → Primary Key (independent table)
// ----------------------------------------------------------------------
const districtSchema = new mongoose.Schema(
    { districtname: { type: String, required: true, trim: true } },
    { collection: "districts", timestamps: true }
);
const District = mongoose.model("District", districtSchema);

// ----------------------------------------------------------------------

// Section schema  → Primary Key (independent table)
const sectionSchema = new mongoose.Schema(
    { sectionname: { type: String, required: true, trim: true } },
    { collection: "sectionports", timestamps: true }
);
const Section = mongoose.model("Section", sectionSchema)

// ----------------------------------------------------------------------

// SectionSub schema → Foreign keys from District & Section
const sectionsubSchema = new mongoose.Schema(
    {
        sectionsubname: { type: String, required: true, trim: true },
        sectionid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Section",
            required: true,
            trim: true
        },
        districtid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "District",
            required: true,
            trim: true
        },
    },
    { collection: "sectionsubs", timestamps: true }
);
const SectionSub = mongoose.model("SectionSub", sectionsubSchema)

// ----------------------------------------------------------------------


const adminSchema = new mongoose.Schema(
    {
        adminname: { type: String, required: true, trim: true },
        adminemail: { type: String, required: true, trim: true },
        adminpass: { type: String, required: true, trim: true }
    },
    { collection: "admins", timestamps: true }
);

const Admin = mongoose.model("Admin", adminSchema);




const wardSchema = new mongoose.Schema(
    {
        wardname: { type: String, required: true, trim: true },
        sectionsubid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SectionSub",
            required: true,
        },
    },
    { collection: "wards", timestamps: true }
);
const Ward = mongoose.model("Ward", wardSchema);

const electionSchema = new mongoose.Schema(
  {
    electiondate: { type: Date, default: Date.now }, // auto insert
    electionfordate: { type: Date, required: true },
    electiondetails: { type: String, required: true, trim: true },
    electionstatus: { type: Number, default: 0 },
  },
  { collection: "election", timestamps: true }
);

const Election = mongoose.model("Election", electionSchema);



const userSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, trim: true },
        useraddress: { type: String, required: true, trim: true },
        usergender: { type: String, required: true, trim: true },
        uservoterid: { type: String, required: true, trim: true },
        userphoto: { type: String },
        userproof: { type: String },
        useremail: { type: String, required: true, trim: true },
        userpass: { type: String, required: true }, // hashed or plain (your choice)
        wardid: { type: mongoose.Schema.Types.ObjectId, ref: "Ward", required: true },
        userstatus: { type: Number, default: 0 }, // 0=pending,1=accepted,2=rejected
    },
    { collection: "users", timestamps: true }
);

const User = mongoose.model("User", userSchema);



const electionagentSchema = new mongoose.Schema(
    {
        agentname: { type: String, required: true, trim: true },
        agentaddress: { type: String, required: true, trim: true },
        agentplace: { type: String, required: true, trim: true },
        agentemail: { type: String, required: true, trim: true },
        agentpass: { type: String, required: true, trim: true },
        agentvoteridno: { type: String, required: true, trim: true },
        agentemploymentidno: { type: String, required: true, trim: true },
        agentadhaarno: { type: String, required: true, trim: true },
        agentphoto: { type: String, required: true, trim: true },
        agentgender: { type: String, required: true, trim: true },

        // Better: reference district properly
        districtid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "District",
            required: true,
        },

        agentdoj: { type: Date, required: true },
        agentstatus: { type: Number, default: 0 }, // 0=pending,1=accepted,2=rejected

    },
    { collection: "electionagents", timestamps: true }
);

const ElectionAgent = mongoose.model("ElectionAgent", electionagentSchema);

const assignagentSchema = new mongoose.Schema(
    {
        assignagentdate: { type: Date, default: Date.now }, // ✅ auto insert

        electionid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Election",
            required: true,
        },
        wardid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Ward",
            required: true,
        },
        agentid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "ElectionAgent",
            required: true,
        },
    },
    { collection: "assignagents", timestamps: true }
);

const AssignAgent = mongoose.model("AssignAgent", assignagentSchema);

const candidateSchema = new mongoose.Schema(
    {
        userid: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        electionid: { type: mongoose.Schema.Types.ObjectId, ref: "Election", required: true },
        wardid: { type: mongoose.Schema.Types.ObjectId, ref: "Ward", required: true },
        candidatesubmissiondate: { type: Date, default: Date.now },
        candidate_amount: { type: String },
        candidate_signname: { type: String, required: true },
        candidate_sign: { type: String, required: true },
        candidatestatus: { type: Number, default: 0 }, // pending/approved/rejected
    },
    { collection: "candidates", timestamps: true }
);

const Candidate = mongoose.model("Candidate", candidateSchema);
const campaignSchema = new mongoose.Schema(
    {
        campaigndatetime: { type: Date, default: Date.now },
        campaigndetails: { type: String, required: true, trim: true },

        campaignfile: { type: String, required: true }, // "/uploads/xxx.jpg"

        candidateid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Candidate",
            required: true,
        },
    },
    { collection: "campaigns", timestamps: true }
);

const Campaign = mongoose.model("Campaign", campaignSchema);


const likeSchema = new mongoose.Schema(
    {
        userid: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        campaignid: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign", required: true },
    },
    { collection: "likes", timestamps: true }
);

// ✅ prevent duplicate likes
likeSchema.index({ userid: 1, campaignid: 1 }, { unique: true });

const Like = mongoose.model("Like", likeSchema);


const commentSchema = new mongoose.Schema(
    {
        commentdatetime: { type: Date, default: Date.now },
        userid: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        campaignid: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign", required: true },
        commentcontent: { type: String, required: true, trim: true },
    },
    { collection: "comments", timestamps: true }
);

const Comment = mongoose.model("Comment", commentSchema);


const pollingSchema = new mongoose.Schema(
    {
        pollingdatetime: { type: Date, required: true },

        userid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        candidateid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Candidate",
            required: true
        },

        pollingstatus: {
            type: Number,
            default: 0
        }
    },
    { collection: "polling", timestamps: true }
);

const Polling = mongoose.model("Polling", pollingSchema);

const complaintSchema = new mongoose.Schema(
    {
        complainttitle: { type: String, required: true, trim: true },
        complaintcontent: { type: String, required: true, trim: true },
        complaintdate: { type: Date, default: Date.now },
        userid: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        complaintstatus: { type: Number, default: 0 }, // 0: Pending, 1: Replied
        complaintreply: { type: String, default: "" },
    },
    { collection: "complaints", timestamps: true }
);
const Complaints = mongoose.model("Complaints", complaintSchema)

const feedbackSchema = new mongoose.Schema(
    {
        feedbackcontent: { type: String, required: true, trim: true },
        feedbackdate: { type: Date, default: Date.now },
        userid: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    },
    { collection: "feedback", timestamps: true }
);
const Feedback = mongoose.model("Feedback", feedbackSchema)

// -------------------- DISTRICT CRUD APIs --------------------

// INSERT
app.post("/district", async (req, res) => {
    try {
        const { districtname } = req.body;

        if (!districtname || !districtname.trim()) {
            return res.status(400).json({ message: "districtname is required" });
        }

        const data = await District.create({ districtname: districtname.trim() });
        res.json({ message: "District inserted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET ALL
app.get("/district", async (req, res) => {
    try {
        const data = await District.find().sort({ createdAt: -1 });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET ONE
app.get("/district/:id", async (req, res) => {
    try {
        const data = await District.findById(req.params.id);
        if (!data) return res.status(404).json({ message: "District not found" });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE
app.put("/district/:id", async (req, res) => {
    try {
        const { districtname } = req.body;

        if (!districtname || !districtname.trim()) {
            return res.status(400).json({ message: "districtname is required" });
        }

        const data = await District.findByIdAndUpdate(
            req.params.id,
            { districtname: districtname.trim() },
            { new: true }
        );

        if (!data) return res.status(404).json({ message: "District not found" });

        res.json({ message: "Updated successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete("/district/:id", async (req, res) => {
    try {
        const data = await District.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "District not found" });

        res.json({ message: "Deleted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



// --------------------- ADMIN CRUD APIs ---------------------

// CREATE
app.post("/adminreg", async (req, res) => {
    try {
        const { adminname, adminemail, adminpass } = req.body;

        if (!adminname || !adminname.trim())
            return res.status(400).json({ message: "adminname required" });

        if (!adminemail || !adminemail.trim())
            return res.status(400).json({ message: "adminemail required" });

        if (!adminpass || !adminpass.trim())
            return res.status(400).json({ message: "adminpass required" });

        const data = await Admin.create({
            adminname: adminname.trim(),
            adminemail: adminemail.trim(),
            adminpass: adminpass.trim(),
        });

        res.json({ message: "Admin added successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ALL
app.get("/adminreg", async (req, res) => {
    try {
        const data = await Admin.find().sort({ createdAt: -1 });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ONE
app.get("/adminreg/:id", async (req, res) => {
    try {
        const data = await Admin.findById(req.params.id);
        if (!data) return res.status(404).json({ message: "Admin not found" });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE
app.put("/adminreg/:id", async (req, res) => {
    try {
        const { adminname, adminemail, adminpass } = req.body;

        if (!adminname || !adminname.trim())
            return res.status(400).json({ message: "adminname required" });

        if (!adminemail || !adminemail.trim())
            return res.status(400).json({ message: "adminemail required" });

        if (!adminpass || !adminpass.trim())
            return res.status(400).json({ message: "adminpass required" });

        const data = await Admin.findByIdAndUpdate(
            req.params.id,
            {
                adminname: adminname.trim(),
                adminemail: adminemail.trim(),
                adminpass: adminpass.trim(),
            },
            { new: true }
        );

        if (!data) return res.status(404).json({ message: "Admin not found" });

        res.json({ message: "Updated successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete("/adminreg/:id", async (req, res) => {
    try {
        const data = await Admin.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "Admin not found" });

        res.json({ message: "Deleted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ...................................................

//----------------------SECTIONPORT API-------------------------
app.post("/sectionports", async (req, res) => {
    try {
        const { sectionname } = req.body;
        await Section.create({ sectionname });
        res.json({ message: "SectionPort added successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// retunrs as data for section
app.get("/sectionports", async (req, res) => {
    try {
        const data = await Section.find();
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/sectionports/:id", async (req, res) => {
    try {
        const { sectionname } = req.body;
        await Section.findByIdAndUpdate(req.params.id, { sectionname });
        res.json({ "msg": "updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/sectionports/:id", async (req, res) => {
    try {
        const data = await Section.findByIdAndDelete(req.params.id);
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }

});

// ..........................................................


// CREATE
app.post("/sectionsubports", async (req, res) => {
    try {
        const { name, sectionId, districtId } = req.body;

        if (!districtId) return res.status(400).json({ message: "districtId required" });
        if (!sectionId) return res.status(400).json({ message: "sectionId required" });
        if (!name || !name.trim()) return res.status(400).json({ message: "name required" });

        const data = await SectionSub.create({
            sectionsubname: name.trim(),
            sectionid: sectionId,
            districtid: districtId,
        });

        res.json({ message: "SectionSub inserted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ALL (Show all data below) + optional filter by query
app.get("/sectionsubs", async (req, res) => {
    try {
        const { districtId, sectionId } = req.query;

        const filter = {};
        if (districtId) filter.districtid = districtId;
        if (sectionId) filter.sectionid = sectionId;

        const data = await SectionSub.find(filter)
            .populate("districtid", "districtname")
            .populate("sectionid", "sectionname")
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ONE
app.get("/sectionsubs/:id", async (req, res) => {
    try {
        const data = await SectionSub.findById(req.params.id)
            .populate("districtid", "districtname")
            .populate("sectionid", "sectionname");

        if (!data) return res.status(404).json({ message: "SectionSub not found" });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE  (IMPORTANT: route must start with "/")
app.put("/sectionsubs/:id", async (req, res) => {
    try {
        const { sectionsubname, sectionid, districtid } = req.body;

        if (!districtid) return res.status(400).json({ message: "districtid required" });
        if (!sectionid) return res.status(400).json({ message: "sectionid required" });
        if (!sectionsubname || !sectionsubname.trim())
            return res.status(400).json({ message: "sectionsubname required" });

        const data = await SectionSub.findByIdAndUpdate(
            req.params.id,
            {
                sectionsubname: sectionsubname.trim(),
                sectionid,
                districtid,
            },
            { new: true }
        )
            .populate("districtid", "districtname")
            .populate("sectionid", "sectionname");

        if (!data) return res.status(404).json({ message: "SectionSub not found" });

        res.json({ message: "Updated successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete("/sectionsubs/:id", async (req, res) => {
    try {
        const data = await SectionSub.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "SectionSub not found" });
        res.json({ message: "Deleted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ...........................................................................
// -------------------- WARD CRUD APIs --------------------

// CREATE
app.post("/ward", async (req, res) => {
    try {
        const { name, sectionsubId } = req.body;

        if (!sectionsubId) return res.status(400).json({ message: "sectionsubId required" });
        if (!name || !name.trim()) return res.status(400).json({ message: "ward name required" });

        const data = await Ward.create({
            wardname: name.trim(),
            sectionsubid: sectionsubId,
        });

        res.json({ message: "Ward inserted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ALL (show all below) + optional filter by sectionsubId
app.get("/ward", async (req, res) => {
    try {
        const { sectionsubId } = req.query;

        const filter = {};
        if (sectionsubId) filter.sectionsubid = sectionsubId;

        const data = await Ward.find(filter)
            .populate("sectionsubid", "sectionsubname districtid sectionid")
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ONE
app.get("/ward/:id", async (req, res) => {
    try {
        const data = await Ward.findById(req.params.id)
            .populate("sectionsubid", "sectionsubname districtid sectionid");

        if (!data) return res.status(404).json({ message: "Ward not found" });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE (IMPORTANT: must start with "/")
app.put("/ward/:id", async (req, res) => {
    try {
        const { wardname, sectionsubid } = req.body;

        if (!sectionsubid) return res.status(400).json({ message: "sectionsubid required" });
        if (!wardname || !wardname.trim()) return res.status(400).json({ message: "wardname required" });

        const data = await Ward.findByIdAndUpdate(
            req.params.id,
            {
                wardname: wardname.trim(),
                sectionsubid: sectionsubid,
            },
            { new: true }
        ).populate("sectionsubid", "sectionsubname districtid sectionid");

        if (!data) return res.status(404).json({ message: "Ward not found" });

        res.json({ message: "Updated successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete("/ward/:id", async (req, res) => {
    try {
        const data = await Ward.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "Ward not found" });

        res.json({ message: "Deleted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



// -------------------- ELECTION CRUD APIs --------------------
app.post("/election", async (req, res) => {
  try {
    const { electionfordate, electiondetails } = req.body;

    if (!electionfordate) {
      return res.status(400).json({ message: "electionfordate required" });
    }

    if (!electiondetails || !electiondetails.trim()) {
      return res.status(400).json({ message: "electiondetails required" });
    }

    const data = await Election.create({
      electionfordate: new Date(electionfordate),
      electiondetails: electiondetails.trim(),
    });

    res.json({ message: "Election inserted successfully", data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
app.get("/election", async (req, res) => {
    try {
        const data = await Election.find().sort({ createdAt: -1 });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ ONE
app.get("/election/:id", async (req, res) => {
    try {
        const data = await Election.findById(req.params.id);
        if (!data) return res.status(404).json({ message: "Election not found" });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.put("/election/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { electionfordate, electiondetails } = req.body;

    if (!electionfordate) {
      return res.status(400).json({ message: "electionfordate required" });
    }

    if (!electiondetails || !electiondetails.trim()) {
      return res.status(400).json({ message: "electiondetails required" });
    }

    const data = await Election.findByIdAndUpdate(
      id,
      {
        electionfordate: new Date(electionfordate),
        electiondetails: electiondetails.trim(),
      },
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Election not found" });
    }

    res.json({ message: "Election updated successfully", data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete("/election/:id", async (req, res) => {
  try {
    const electionId = req.params.id;

    await Election.findByIdAndDelete(electionId);

    // delete related candidates
    await Candidate.deleteMany({ electionid: electionId });

    res.json({ message: "Election and candidates deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/// -------------------- USER INSERT ONLY --------------------

app.post(
    "/user",
    upload.fields([
        { name: "photo", maxCount: 1 },
        { name: "proof", maxCount: 1 },
    ]),
    async (req, res) => {
        try {
            const {
                username,
                useraddress,
                usergender,
                uservoterid,
                useremail,
                userpass,
                wardid,
            } = req.body;

            const photo = req.files?.photo
                ? "/uploads/" + req.files.photo[0].filename
                : "";

            const proof = req.files?.proof
                ? "/uploads/" + req.files.proof[0].filename
                : "";

            const data = await User.create({
                username,
                useraddress,
                usergender,
                uservoterid,
                userphoto: photo,
                userproof: proof,
                useremail,
                userpass,
                wardid,
                userstatus: 0, // pending
            });

            res.json({ message: "User inserted successfully", data });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);



app.post("/electionagent", upload.single("agentphoto"), async (req, res) => {
    try {
        const {
            agentname,
            agentaddress,
            agentplace,
            agentemail,
            agentpass,
            agentvoteridno,
            agentemploymentidno,
            agentadhaarno,
            agentgender,
            districtid,
            agentdoj,
        } = req.body;

        if (!req.file) return res.status(400).json({ message: "agentphoto required" });

        const photoPath = "/uploads/" + req.file.filename;

        const data = await ElectionAgent.create({
            agentname,
            agentaddress,
            agentplace,
            agentemail,
            agentpass,
            agentvoteridno,
            agentemploymentidno,
            agentadhaarno,
            agentgender,
            districtid,
            agentdoj: new Date(agentdoj),
            agentphoto: photoPath,
        });

        res.json({ message: "ElectionAgent created", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/electionagent", async (req, res) => {
    try {
        const data = await ElectionAgent.find()
            .populate("districtid", "districtname")
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/electionagent/:id", async (req, res) => {
    try {
        const data = await ElectionAgent.findById(req.params.id).populate(
            "districtid",
            "districtname"
        );

        if (!data) return res.status(404).json({ message: "ElectionAgent not found" });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});





app.put("/electionagent/:id", upload.single("agentphoto"), async (req, res) => {
    try {
        const existing = await ElectionAgent.findById(req.params.id);
        if (!existing) return res.status(404).json({ message: "ElectionAgent not found" });

        let photoPath = existing.agentphoto;

        // if new photo uploaded, delete old file 
        if (req.file) {
            const oldFile = path.join(__dirname, "public", existing.agentphoto);
            if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
            photoPath = "/uploads/" + req.file.filename;
        }

        const payload = {
            ...req.body,
            agentphoto: photoPath,
        };

        if (payload.agentdoj) payload.agentdoj = new Date(payload.agentdoj);

        const data = await ElectionAgent.findByIdAndUpdate(req.params.id, payload, {
            new: true,
        }).populate("districtid", "districtname");

        res.json({ message: "ElectionAgent updated", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});





app.put("/electionagent/:id", upload.single("agentphoto"), async (req, res) => {
    try {
        const existing = await ElectionAgent.findById(req.params.id);
        if (!existing) return res.status(404).json({ message: "ElectionAgent not found" });

        let photoPath = existing.agentphoto;

        // if new photo uploaded, delete old file (optional but good)
        if (req.file) {
            const oldFile = path.join(__dirname, "public", existing.agentphoto);
            if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
            photoPath = "/uploads/" + req.file.filename;
        }

        const payload = {
            ...req.body,
            agentphoto: photoPath,
        };

        if (payload.agentdoj) payload.agentdoj = new Date(payload.agentdoj);

        const data = await ElectionAgent.findByIdAndUpdate(req.params.id, payload, {
            new: true,
        }).populate("districtid", "districtname");

        res.json({ message: "ElectionAgent updated", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



// -------------------- ELECTION AGENT CHANGE PASSWORD --------------------
app.put("/electionagent/changepassword/:id", async (req, res) => {
    try {
        const { oldpass, newpass } = req.body;

        if (!oldpass || !oldpass.trim())
            return res.status(400).json({ message: "oldpass required" });

        if (!newpass || !newpass.trim())
            return res.status(400).json({ message: "newpass required" });

        const agent = await ElectionAgent.findById(req.params.id);
        if (!agent) return res.status(404).json({ message: "ElectionAgent not found" });

        if (agent.agentpass !== oldpass.trim()) {
            return res.status(401).json({ message: "Old password is incorrect" });
        }

        agent.agentpass = newpass.trim();
        await agent.save();

        res.json({ message: "Password changed successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/assignagent", async (req, res) => {
    try {
        const { electionid, wardid, agentid } = req.body;

        if (!electionid) return res.status(400).json({ message: "electionid required" });
        if (!wardid) return res.status(400).json({ message: "wardid required" });
        if (!agentid) return res.status(400).json({ message: "agentid required" });

        const data = await AssignAgent.create({
            electionid,
            wardid,
            agentid,
            // ✅ assignagentdate will be automatic
        });

        res.json({ message: "Assigned successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/assignagent", async (req, res) => {
    try {
        const data = await AssignAgent.find()
            .populate("electionid", "electiondetails electionfordate")
            .populate("agentid", "agentname agentemail")
            .populate({
                path: "wardid",
                select: "wardname sectionsubid",
                populate: {
                    path: "sectionsubid",
                    select: "sectionsubname districtid sectionid",
                    populate: [
                        { path: "districtid", select: "districtname" },
                        { path: "sectionid", select: "sectionname" },
                    ],
                },
            })
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/assignagent/:id", async (req, res) => {
    try {
        const data = await AssignAgent.findById(req.params.id)
            .populate("electionid", "electiondetails electionfordate")
            .populate("agentid", "agentname agentemail")
            .populate("wardid", "wardname");

        if (!data) return res.status(404).json({ message: "AssignAgent not found" });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/assignagent/:id", async (req, res) => {
    try {
        const { electionid, wardid, agentid } = req.body;

        if (!electionid) return res.status(400).json({ message: "electionid required" });
        if (!wardid) return res.status(400).json({ message: "wardid required" });
        if (!agentid) return res.status(400).json({ message: "agentid required" });

        const data = await AssignAgent.findByIdAndUpdate(
            req.params.id,
            { electionid, wardid, agentid }, // ✅ no date
            { new: true }
        );

        if (!data) return res.status(404).json({ message: "AssignAgent not found" });
        res.json({ message: "Updated successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete("/assignagent/:id", async (req, res) => {
    try {
        const data = await AssignAgent.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "AssignAgent not found" });

        res.json({ message: "Deleted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -------------------- LOGIN (Admin/User/Agent) --------------------
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({ message: "Email required" });
    }

    if (!password || !password.trim()) {
      return res.status(400).json({ message: "Password required" });
    }

    const e = email.trim();
    const p = password.trim();

    // 1) ADMIN
    const admin = await Admin.findOne({ adminemail: e, adminpass: p });
    if (admin) {
      return res.json({
        role: "admin",
        id: admin._id,
        message: "Admin login successful",
      });
    }

    // 2) USER
    const user = await User.findOne({ useremail: e, userpass: p });
    if (user) {
      if (user.userstatus === 0) {
        return res.status(403).json({
          message: "Your account is still pending approval",
        });
      }

      if (user.userstatus === 2) {
        return res.status(403).json({
          message: "Your account has been rejected",
        });
      }

      if (user.userstatus === 1) {
        return res.json({
          role: "user",
          id: user._id,
          message: "User login successful",
        });
      }
    }

    // 3) ELECTION AGENT
    const agent = await ElectionAgent.findOne({ agentemail: e, agentpass: p });
    if (agent) {
      if (agent.agentstatus === 0) {
        return res.status(403).json({
          message: "Your agent account is still pending approval",
        });
      }

      if (agent.agentstatus === 2) {
        return res.status(403).json({
          message: "Your agent account has been rejected",
        });
      }

      if (agent.agentstatus === 1) {
        return res.json({
          role: "electionagent",
          id: agent._id,
          message: "Agent login successful",
        });
      }
    }

    return res.status(401).json({ message: "Invalid email or password" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET USER BY ID
app.get("/user/:id", async (req, res) => {
    try {
        const data = await User.findById(req.params.id)
            .populate({
                path: "wardid",
                select: "wardname sectionsubid",
                populate: {
                    path: "sectionsubid",
                    select: "sectionsubname districtid sectionid",
                    populate: [
                        { path: "districtid", select: "districtname" },
                        { path: "sectionid", select: "sectionname" },
                    ],
                },
            });

        if (!data) return res.status(404).json({ message: "User not found" });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/user/applications/:uid", async (req, res) => {
  try {
    const { uid } = req.params;

    const data = await Candidate.find({ userid: uid })
      .populate("userid", "username useremail uservoterid userproof")
      .populate("electionid", "electiondetails electionfordate")
      .populate({
        path: "wardid",
        populate: {
          path: "sectionsubid",
          populate: [
            { path: "districtid", model: "District" },
            { path: "sectionid", model: "Section" },
          ],
        },
      })
      .sort({ createdAt: -1 });

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/candidate/:id", async (req, res) => {
  try {
    const data = await Candidate.findById(req.params.id)
      .populate("userid", "username useremail uservoterid")
      .populate("electionid", "electiondetails electionfordate")
      .populate({
        path: "wardid",
        populate: {
          path: "sectionsubid",
          populate: [
            { path: "districtid", model: "District" },
            { path: "sectionid", model: "Section" },
          ],
        },
      });

    if (!data) {
      return res.status(404).json({ message: "Candidate application not found" });
    }

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put("/candidate/payment/:id", async (req, res) => {
  try {
    const data = await Candidate.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Candidate application not found" });
    }

    if (data.candidatestatus !== 1) {
      return res.status(400).json({
        message: "Only accepted applications can complete payment",
      });
    }

    data.candidatestatus = 3;
    await data.save();

    res.json({
      message: "Payment completed successfully. Candidate status updated.",
      data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- UPDATE USER PROFILE --------------------
app.put(
    "/user/:id",
    upload.fields([
        { name: "photo", maxCount: 1 },
        { name: "proof", maxCount: 1 },
    ]),
    async (req, res) => {
        try {
            const { username, useraddress, usergender } = req.body;

            const user = await User.findById(req.params.id);
            if (!user) return res.status(404).json({ message: "User not found" });

            let photoPath = user.userphoto;
            let proofPath = user.userproof;

            // If new photo uploaded
            if (req.files?.photo) {
                photoPath = "/uploads/" + req.files.photo[0].filename;
            }

            // If new proof uploaded
            if (req.files?.proof) {
                proofPath = "/uploads/" + req.files.proof[0].filename;
            }

            const updated = await User.findByIdAndUpdate(
                req.params.id,
                {
                    username,
                    useraddress,
                    usergender,
                    userphoto: photoPath,
                    userproof: proofPath,
                },
                { new: true }
            );

            res.json({ message: "Profile updated successfully", data: updated });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);



// -------------------- USER CHANGE PASSWORD --------------------
app.put("/user/changepassword/:id", async (req, res) => {
    try {
        const { oldpass, newpass } = req.body;

        if (!oldpass || !oldpass.trim())
            return res.status(400).json({ message: "oldpass required" });

        if (!newpass || !newpass.trim())
            return res.status(400).json({ message: "newpass required" });

        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        // ✅ check old password
        if (user.userpass !== oldpass.trim()) {
            return res.status(401).json({ message: "Old password is incorrect" });
        }

        user.userpass = newpass.trim();
        await user.save();

        res.json({ message: "Password changed successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// -------------------- GET USERS FOR ELECTION AGENT --------------------
app.get("/agent/users/:agentId", async (req, res) => {
    try {
        const agentId = req.params.agentId;

        // find wards assigned to this agent
        const assignments = await AssignAgent.find({ agentid: agentId });

        const wardIds = assignments.map((a) => a.wardid);

        if (wardIds.length === 0)
            return res.json({ data: [] });

        const users = await User.find({ wardid: { $in: wardIds } })
            .populate({
                path: "wardid",
                populate: {
                    path: "sectionsubid",
                    populate: [
                        { path: "districtid", select: "districtname" },
                        { path: "sectionid", select: "sectionname" },
                    ],
                },
            })
            .sort({ createdAt: -1 });

        res.json({ data: users });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------------- LOAD AGENTS FOR ADMIN ----------------
app.get("/admin/agent/:eid", async (req, res) => {
    try {
        const agents = await ElectionAgent.find({
            adminid: req.params.eid,
        }).populate("districtid", "districtname");

        res.json({ data: agents });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// -------------------- VERIFY USER --------------------
app.put("/agent/verify-user/:userId", async (req, res) => {
    try {
        const { status } = req.body; // 1 or 2

        if (![1, 2].includes(status))
            return res.status(400).json({ message: "Invalid status" });

        const user = await User.findByIdAndUpdate(
            req.params.userId,
            { userstatus: status },
            { new: true }
        );

        if (!user)
            return res.status(404).json({ message: "User not found" });

        res.json({ message: "User status updated", data: user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



// -------------------- VERIFY Agent --------------------
app.put("/admin/verify-agent/:agentId", async (req, res) => {
    try {
        const { status } = req.body;

        if (![1, 2].includes(status))
            return res.status(400).json({ message: "Invalid status" });

        const agent = await ElectionAgent.findByIdAndUpdate(
            req.params.agentId,
            { agentstatus: status },
            { new: true }
        );

        if (!agent)
            return res.status(404).json({ message: "Agent not found" });

        res.json({ message: "Agent status updated", data: agent });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// -------------------- APPLY AS CANDIDATE (ONLY 20 DAYS BEFORE) --------------------
app.post("/candidate/apply", async (req, res) => {
    try {

        const { userid, electionid } = req.body;

        const user = await User.findById(userid);
        if (!user) return res.status(404).json({ message: "User not found" });

        const election = await Election.findById(electionid);
        if (!election) return res.status(404).json({ message: "Election not found" });

        const today = new Date();
        today.setHours(0,0,0,0);

        const electionDate = new Date(election.electionfordate);
        electionDate.setHours(0,0,0,0);

        const diffDays = Math.floor(
            (electionDate.getTime() - today.getTime()) / (1000*60*60*24)
        );

        if (diffDays < 20) {
            return res.status(400).json({
                message: `You can apply only 20 days before election`
            });
        }

        // const existing = await Candidate.findOne({ userid, electionid });

        // if (existing) {
        //     return res.status(400).json({ message: "Already applied" });
        // }

        const data = await Candidate.create({
            userid,
            electionid,
            wardid: user.wardid || null
        });

        res.json({ message: "Applied successfully", data });

    } catch (err) {

        console.log(err); // important

        res.status(500).json({
            message: "Server error",
            error: err.message
        });

    }
});



// -------------------- AGENT: VIEW CANDIDATE APPLICATIONS (ASSIGNED WARDS ONLY) --------------------
app.get("/agent/candidates/:agentId", async (req, res) => {
    try {
        const agentId = req.params.agentId;

        // get assigned wards for this agent
        const assigns = await AssignAgent.find({ agentid: agentId });
        const wardIds = assigns.map((a) => a.wardid);

        if (wardIds.length === 0) return res.json({ data: [] });

        // candidates only from those wards
        const data = await Candidate.find({ wardid: { $in: wardIds } })
            .populate("userid", "username useremail uservoterid userphoto userproof userstatus")
            .populate("electionid", "electiondetails electionfordate")
            .populate({
                path: "wardid",
                select: "wardname sectionsubid",
                populate: {
                    path: "sectionsubid",
                    select: "sectionsubname districtid sectionid",
                    populate: [
                        { path: "districtid", select: "districtname" },
                        { path: "sectionid", select: "sectionname" },
                    ],
                },
            })
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -------------------- AGENT: APPROVE/REJECT CANDIDATE --------------------
app.put("/agent/candidate-status/:candidateId", async (req, res) => {
    try {
        const { status } = req.body; // 1 or 2

        if (![1, 2].includes(status))
            return res.status(400).json({ message: "Invalid status" });

        const data = await Candidate.findByIdAndUpdate(
            req.params.candidateId,
            { candidatestatus: status },
            { new: true }
        );

        if (!data)
            return res.status(404).json({ message: "Candidate not found" });

        res.json({ message: "Candidate status updated", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -------------------- GET MY FINAL CANDIDATE --------------------
app.get("/candidate/my-approved/:uid", async (req, res) => {
  try {
    const { uid } = req.params;

    const data = await Candidate.findOne({
      userid: uid,
      candidatestatus: 3,
    })
      .populate("userid", "username useremail")
      .populate("electionid", "electiondetails electionfordate")
      .populate("wardid", "wardname");

    res.json({ data: data || null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- VIEW MY CAMPAIGNS ONLY --------------------
app.get("/campaign/user/:uid", async (req, res) => {
  try {
    const candidate = await Candidate.findOne({
      userid: req.params.uid,
      candidatestatus: 3,
    });

    if (!candidate) {
      return res.json({ data: [] });
    }

    const data = await Campaign.find({
      candidateid: candidate._id,
    })
      .populate({
        path: "candidateid",
        populate: [
          { path: "userid", select: "username userphoto" },
          { path: "electionid", select: "electiondetails electionfordate" },
          { path: "wardid", select: "wardname" },
        ],
      })
      .sort({ createdAt: -1 });

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- ADD CAMPAIGN (ONLY FINAL CANDIDATE) --------------------
app.post("/campaign", upload.single("campaignfile"), async (req, res) => {
  try {
    const { userid, campaigndetails } = req.body;

    if (!userid) {
      return res.status(400).json({ message: "userid required" });
    }

    if (!campaigndetails || !campaigndetails.trim()) {
      return res.status(400).json({ message: "campaigndetails required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "campaignfile required" });
    }

    // only payment completed / final candidate
    const candidate = await Candidate.findOne({
      userid,
      candidatestatus: 3,
    });

    if (!candidate) {
      return res.status(403).json({
        message: "Only payment completed candidates can add campaign",
      });
    }

    const filePath = "/uploads/" + req.file.filename;

    const data = await Campaign.create({
      campaigndetails: campaigndetails.trim(),
      campaignfile: filePath,
      candidateid: candidate._id,
    });

    res.json({ message: "Campaign added successfully", data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// -------------------- AGENT: VIEW CAMPAIGNS (ASSIGNED WARDS ONLY) --------------------
app.get("/agent/campaigns/:agentId", async (req, res) => {
  try {
    const agentId = req.params.agentId;

    // find wards assigned to this agent
    const assigns = await AssignAgent.find({ agentid: agentId });
    const wardIds = assigns.map((a) => a.wardid);

    if (wardIds.length === 0) {
      return res.json({ data: [] });
    }

    // find final candidates in those wards
    const candidates = await Candidate.find({
      wardid: { $in: wardIds },
      candidatestatus: 3, // final candidate only
    }).select("_id");

    const candidateIds = candidates.map((c) => c._id);

    if (candidateIds.length === 0) {
      return res.json({ data: [] });
    }

    // campaigns by those candidates
    const data = await Campaign.find({ candidateid: { $in: candidateIds } })
      .populate({
        path: "candidateid",
        populate: [
          { path: "userid", select: "username useremail" },
          { path: "wardid", select: "wardname" },
          { path: "electionid", select: "electiondetails electionfordate" },
        ],
      })
      .sort({ createdAt: -1 });

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- USER: VIEW CAMPAIGNS (MY WARD ONLY) --------------------
app.get("/user/campaigns/:userid", async (req, res) => {
  try {
    const userid = req.params.userid;

    // get user ward
    const user = await User.findById(userid);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const wardId = user.wardid;

    // get final candidates in same ward
    const candidates = await Candidate.find({
      wardid: wardId,
      candidatestatus: 3, // final candidate only
    }).select("_id");

    const candidateIds = candidates.map((c) => c._id);

    if (candidateIds.length === 0) {
      return res.json({ data: [] });
    }

    // get campaigns by those candidates
    const data = await Campaign.find({ candidateid: { $in: candidateIds } })
      .populate({
        path: "candidateid",
        populate: [
          { path: "userid", select: "username useremail userphoto" },
          { path: "electionid", select: "electiondetails electionfordate" },
          { path: "wardid", select: "wardname" },
        ],
      })
      .sort({ createdAt: -1 });

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// -------------------- TOGGLE LIKE --------------------
app.post("/like/toggle", async (req, res) => {
    try {
        const { userid, campaignid } = req.body;

        if (!userid || !campaignid)
            return res.status(400).json({ message: "userid & campaignid required" });

        const existing = await Like.findOne({ userid, campaignid });

        if (existing) {
            await Like.deleteOne({ _id: existing._id });
            return res.json({ message: "Unliked", liked: false });
        } else {
            await Like.create({ userid, campaignid });
            return res.json({ message: "Liked", liked: true });
        }
    } catch (err) {
        // if duplicate key happens, treat as liked
        if (String(err.message).includes("E11000")) {
            return res.json({ message: "Liked", liked: true });
        }
        res.status(500).json({ error: err.message });
    }
});


// -------------------- LIKE SUMMARY FOR USER --------------------
app.get("/like/summary", async (req, res) => {
    try {
        const { userid, campaignIds } = req.query;

        if (!userid) return res.status(400).json({ message: "userid required" });
        if (!campaignIds) return res.json({ counts: {}, likedSet: [] });

        const ids = String(campaignIds)
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean);

        // counts per campaign
        const countsAgg = await Like.aggregate([
            { $match: { campaignid: { $in: ids.map((x) => new mongoose.Types.ObjectId(x)) } } },
            { $group: { _id: "$campaignid", count: { $sum: 1 } } },
        ]);

        const counts = {};
        countsAgg.forEach((x) => {
            counts[String(x._id)] = x.count;
        });

        // user liked which campaigns
        const myLikes = await Like.find({
            userid,
            campaignid: { $in: ids },
        }).select("campaignid");

        const likedSet = myLikes.map((x) => String(x.campaignid));

        res.json({ counts, likedSet });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// -------------------- ADD COMMENT --------------------
app.post("/comment", async (req, res) => {
    try {
        const { userid, campaignid, commentcontent } = req.body;

        if (!userid || !campaignid)
            return res.status(400).json({ message: "userid & campaignid required" });

        if (!commentcontent || !commentcontent.trim())
            return res.status(400).json({ message: "commentcontent required" });

        const data = await Comment.create({
            userid,
            campaignid,
            commentcontent: commentcontent.trim(),
        });

        res.json({ message: "Comment added", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// -------------------- GET COMMENTS BY CAMPAIGN --------------------
app.get("/comment/:campaignId", async (req, res) => {
    try {
        const data = await Comment.find({ campaignid: req.params.campaignId })
            .populate("userid", "username")
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// -------------------- EDIT OWN COMMENT --------------------
app.put("/comment/:commentId", async (req, res) => {
    try {
        const { userid, commentcontent } = req.body;

        if (!userid) return res.status(400).json({ message: "userid required" });
        if (!commentcontent || !commentcontent.trim())
            return res.status(400).json({ message: "commentcontent required" });

        const comment = await Comment.findById(req.params.commentId);
        if (!comment) return res.status(404).json({ message: "Comment not found" });

        // ✅ allow only owner
        if (String(comment.userid) !== String(userid))
            return res.status(403).json({ message: "Not allowed" });

        comment.commentcontent = commentcontent.trim();
        comment.commentdatetime = new Date(); // update time
        await comment.save();

        res.json({ message: "Comment updated", data: comment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



// -------------------- DELETE OWN COMMENT --------------------
app.delete("/comment/:commentId", async (req, res) => {
    try {
        const { userid } = req.query;

        if (!userid) return res.status(400).json({ message: "userid required" });

        const comment = await Comment.findById(req.params.commentId);
        if (!comment) return res.status(404).json({ message: "Comment not found" });

        // ✅ allow only owner
        if (String(comment.userid) !== String(userid))
            return res.status(403).json({ message: "Not allowed" });

        await Comment.deleteOne({ _id: req.params.commentId });

        res.json({ message: "Comment deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/campaign", async (req, res) => {
    const data = await Campaign.find()
        .populate({
            path: "candidateid",
            populate: { path: "userid" }
        })
        .lean();

    for (let c of campaigns) {
        c.likeCount = await Like.countDocuments({ campaignId: c._id });
    }
});


// -------------------- GET APPROVED CANDIDATES --------------------
app.get("/candidates", async (req, res) => {
    try {
        const data = await Candidate.find({ candidatestatus: 3 }) // only approved
            .populate("userid", "username")   // ✅ get candidate name
            .sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



// -------------------- GET FINAL CANDIDATES OF USER WARD --------------------
app.get("/candidates/:userid", async (req, res) => {
  try {
    const { userid } = req.params;

    const user = await User.findById(userid);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const data = await Candidate.find({
      wardid: user.wardid,
      candidatestatus: 3, // final candidates only
    })
      .populate("userid", "username")
      .sort({ createdAt: -1 });

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//symbol adding------------------------------

app.post("/candidates", upload.single("sign"), async (req, res) => {
    try {

        const { userid, electionid, candidate_signname } = req.body;

        const wardData = await User.findById(userid);

        if (!wardData) {
            return res.status(404).json({ message: "User not found" });
        }

        if (!req.file) {
            return res.status(400).json({ message: "Symbol image required" });
        }

        const signPath = "/uploads/" + req.file.filename;

        const data = await Candidate.create({
            userid,
            electionid,
            wardid: wardData.wardid,
            candidate_signname,
            candidate_sign: signPath
        });

        res.json({ message: "Candidate added successfully", data });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});





// polling  stored--------------------------

app.post("/vote/:candidateid", async (req, res) => {
    try {

        const candidateid = req.params.candidateid;
        const { userid } = req.body;

        if (!userid) {
            return res.status(400).json({ message: "User ID required" });
        }

        // Check if user already voted
        const alreadyVoted = await Polling.findOne({ userid });

        if (alreadyVoted) {
            return res.status(400).json({ message: "You already voted!" });
        }

        const vote = new Polling({
            userid: userid,
            candidateid: candidateid,
            pollingdatetime: new Date().toISOString(),
            pollingstatus: 0
        });

        await vote.save();

        res.json({ message: "Vote stored successfully", data: vote });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Server error" });
    }
});


//get poling ---------------------------

app.get("/agent/polling/:agentId", async (req, res) => {
    try {
        const agentId = req.params.agentId;

        const assigns = await AssignAgent.find({ agentid: agentId });
        const wardIds = assigns.map(a => a.wardid);

        if (wardIds.length === 0) {
            return res.json({ data: [] });
        }

        const candidates = await Candidate.find({
            wardid: { $in: wardIds }
        });

        const candidateIds = candidates.map(c => c._id);

        if (candidateIds.length === 0) {
            return res.json({ data: [] });
        }

        const data = await Polling.find({
            candidateid: { $in: candidateIds }
        })
            .populate({
                path: "userid",
                select: "username uservoterid wardid",
                populate: {
                    path: "wardid",
                    select: "wardname sectionsubid",
                    populate: {
                        path: "sectionsubid",
                        select: "sectionsubname districtid sectionid",
                        populate: [
                            { path: "districtid", select: "districtname" },
                            { path: "sectionid", select: "sectionname" }
                        ]
                    }
                }
            })
            .populate({
                path: "candidateid",
                populate: {
                    path: "electionid",
                    select: "electiondetails electionfordate"
                }
            })
            .sort({ createdAt: -1 });

        res.json({ data });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//get user by eid-----------------------------
app.get("/agent/users/:eid", async (req, res) => {
    try {
        const eid = req.params.eid;

        const users = await Polling.find({ electionid: eid })
            .populate("userid")
            .populate("electionid")``
            .populate({
                path: "wardid",
                populate: {
                    path: "sectionsubid",
                    populate: [
                        { path: "sectionid" },
                        { path: "districtid" }
                    ]
                }
            });

        res.json({ data: users });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// verified votee-----------------------
app.put("/vote/verify/:pollId", async (req, res) => {
    try {

        const poll = await Polling.findById(req.params.pollId);

        if (!poll) {
            return res.status(404).json({ message: "Vote not found" });
        }

        poll.pollingstatus = 1;

        await poll.save();

        res.json({
            message: "Vote verified successfully",
            data: poll
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/agent/winners/:agentId", async (req, res) => {
  try {

    const agentId = req.params.agentId;

    // wards assigned to agent
    const assigns = await AssignAgent.find({ agentid: agentId });
    const wardIds = assigns.map(a => a.wardid);

    if (wardIds.length === 0) {
      return res.json({ data: [] });
    }

    const result = await Polling.aggregate([

      {
        $match: { pollingstatus: 1 }
      },

      {
        $lookup: {
          from: "candidates",
          localField: "candidateid",
          foreignField: "_id",
          as: "candidate"
        }
      },

      { $unwind: "$candidate" },

      // only wards assigned to agent
      {
        $match: {
          "candidate.wardid": { $in: wardIds }
        }
      },

      // election join
      {
        $lookup: {
          from: "elections",
          localField: "candidate.electionid",
          foreignField: "_id",
          as: "election"
        }
      },

      { $unwind: "$election" },

      // ✅ check election status
      {
        $match: {
          "election.electionstatus": "1"
        }
      },

      // user
      {
        $lookup: {
          from: "users",
          localField: "candidate.userid",
          foreignField: "_id",
          as: "user"
        }
      },

      { $unwind: "$user" },

      // ward
      {
        $lookup: {
          from: "wards",
          localField: "candidate.wardid",
          foreignField: "_id",
          as: "ward"
        }
      },

      { $unwind: "$ward" },

      // count votes
      {
        $group: {
          _id: "$candidate._id",
          totalVotes: { $sum: 1 },
          candidate: { $first: "$candidate" },
          user: { $first: "$user" },
          ward: { $first: "$ward" }
        }
      },

      { $sort: { totalVotes: -1 } }

    ]);

    res.json({ data: result });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/user/winner/:uid", async (req, res) => {
  try {
    const user = await User.findById(req.params.uid);
    if (!user || !user.wardid) return res.json({ data: [] });

    // Find all candidates in the user's ward
    const candidates = await Candidate.find({ wardid: user.wardid }).populate("electionid");

    // Filter for elections that are marked as "Completed/Declared"
    const declaredCandidates = candidates.filter(c => {
      return c.electionid && (c.electionid.electionstatus == 1 || c.electionid.electionstatus == "1");
    });

    if (declaredCandidates.length === 0) return res.json({ data: [] });

    const candidateIds = declaredCandidates.map(c => c._id);

    const result = await Polling.aggregate([
      {
        $match: {
          candidateid: { $in: candidateIds }
          // pollingstatus: 1 // Only uncomment if you are 100% sure votes are marked as 1
        }
      },
      {
        $group: {
          _id: "$candidateid",
          totalVotes: { $sum: 1 }
        }
      },
      { $sort: { totalVotes: -1 } }
    ]);

    // Populate the candidate, user, and ward info for the UI
    const winners = await Candidate.populate(result, {
      path: "_id",
      populate: [
        { path: "userid", select: "username userphoto" },
        { path: "wardid", select: "wardname" },
        { path: "electionid", select: "electiondetails" }
      ]
    });

    res.json({ data: winners });
  } catch (err) {
    console.error("Winner Error:", err);
    res.status(500).json({ error: err.message });
  }
});


// -------------------- CHECK USER APPLICATION STATUS --------------------
app.get("/candidate/applied/:uid", async (req, res) => {
  try {
    const uid = req.params.uid;

    const list = await Candidate.find({ userid: uid });

    const map = {};

    list.forEach((c) => {
      map[c.electionid] = c.candidatestatus;
    });

    res.json({ data: map });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//Result ---------------------------
app.put("/election/result/:id", async (req, res) => {
  try {

    const { id } = req.params;

    const data = await Election.findByIdAndUpdate(
      id,
      { electionstatus: 1 },
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Election not found" });
    }

    res.json({
      message: "Result declared successfully",
      data,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- COMPLAINT APIs --------------------

// User adds a complaint
app.post("/complaint", async (req, res) => {
    try {
        const { complainttitle, complaintcontent, userid } = req.body;
        const data = await Complaints.create({
            complainttitle,
            complaintcontent,
            userid,
        });
        res.json({ message: "Complaint submitted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin view all complaints
app.get("/complaint", async (req, res) => {
    try {
        const data = await Complaints.find()
            .populate("userid", "username useremail")
            .sort({ createdAt: -1 });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// User view own complaints
app.get("/complaint/:uid", async (req, res) => {
    try {
        const data = await Complaints.find({ userid: req.params.uid })
            .sort({ createdAt: -1 });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin reply to complaint
app.put("/complaint-reply/:id", async (req, res) => {
    try {
        const { complaintreply } = req.body;
        const data = await Complaints.findByIdAndUpdate(
            req.params.id,
            { complaintreply, complaintstatus: 1 },
            { new: true }
        );
        res.json({ message: "Reply sent successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete complaint
app.delete("/complaint/:id", async (req, res) => {
    try {
        await Complaints.findByIdAndDelete(req.params.id);
        res.json({ message: "Complaint deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// -------------------- FEEDBACK APIs --------------------

// User adds feedback
app.post("/feedback", async (req, res) => {
    try {
        const { feedbackcontent, userid } = req.body;
        const data = await Feedback.create({
            feedbackcontent,
            userid,
        });
        res.json({ message: "Feedback submitted successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin view all feedbacks
app.get("/feedback", async (req, res) => {
    try {
        const data = await Feedback.find()
            .populate("userid", "username useremail")
            .sort({ createdAt: -1 });
        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin delete feedback
app.delete("/feedback/:id", async (req, res) => {
    try {
        await Feedback.findByIdAndDelete(req.params.id);
        res.json({ message: "Feedback deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
