// const router = require("express").Router();
// const auth = require("../middlewares/auth.middleware");
// const ctrl = require("../controllers/artifact.controller");

// router.post("/create", auth, ctrl.createArtifact);
// router.get("/", auth, ctrl.getArtifacts);

// module.exports = router;

const router = require("express").Router();
const ctrl = require("../controllers/artifact.controller");
const auth = require("../middlewares/auth.middleware");

router.post("/create", auth, ctrl.createArtifact);
router.get("/get", auth, ctrl.getArtifacts);

router.post("/like/:id", auth, ctrl.likeArtifact);
router.get("/like/:id", auth, ctrl.likeArtifact);

router.post("/comment/:id", auth, ctrl.commentArtifact);
router.get("/comment/:id", auth, ctrl.commentArtifact);

module.exports = router;