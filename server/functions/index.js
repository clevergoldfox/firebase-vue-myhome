/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

exports.helloWorld = onRequest((request, response) => {
  logger.info("Hello logs!", {structuredData: true});
  response.send("Hello from Firebase!");
});

const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true });

admin.initializeApp();
const db = admin.firestore();

// Create
exports.createUser = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    if (req.method !== "POST") return res.status(405).send("Method Not Allowed");
    try {
      const data = req.body;
      const docRef = await db.collection("users").add(data);
      res.status(200).send({ id: docRef.id });
    } catch (error) {
      res.status(500).send(error.message);
    }
  });
});


// GET all items
exports.getUsers = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const snapshot = await db.collection("users").get(); // 🔹 Access 'items' collection

      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(), // 🔹 Combine Firestore ID with document data
      }));

      res.status(200).json(items); // Send array of items to frontend
    } catch (error) {
      console.error("Error fetching items:", error);
      res.status(500).send("Error getting items");
    }
  });
});

// exports.updateUser = functions.https.onRequest((req, res) => {
//   const cors = require("cors")({ origin: true });
//   const admin = require("firebase-admin");

//   cors(req, res, async () => {
//     if (req.method !== "PUT") {
//       return res.status(405).send("Method Not Allowed");
//     }

//     try {
//       const { id, ...data } = req.body;

//       if (!id) return res.status(400).send("Missing item ID");

//       await admin.firestore().collection("users").doc(id).update(data);

//       res.status(200).send("Item updated successfully");
//     } catch (error) {
//       console.error("Update error:", error);
//       res.status(500).send("Failed to update item");
//     }
//   });
// });


exports.updateUser = functions.https.onRequest((req, res) => {
  const cors = require("cors")({ origin: true });
  const admin = require("firebase-admin");

  cors(req, res, async () => {
    if (req.method !== "PUT") return res.status(405).send("Method Not Allowed");

    const { id, ...updateData } = req.body;

    if (!id) return res.status(400).send("Missing 'id' field");

    try {
      const querySnapshot = await admin.firestore()
        .collection("users")
        .where("id", "==", id)
        .limit(1)
        .get();

      if (querySnapshot.empty) {
        return res.status(404).send("User not found with given id");
      }

      const docRef = querySnapshot.docs[0].ref;

      await docRef.update(updateData);

      res.status(200).send("User updated successfully");
    } catch (err) {
      console.error("Error updating user:", err);
      res.status(500).send("Update failed");
    }
  });
});


exports.deleteUser = functions.https.onRequest((req, res) => {
  const cors = require("cors")({ origin: true });
  const admin = require("firebase-admin");

  cors(req, res, async () => {
    if (req.method !== "DELETE") {
      return res.status(405).send("Method Not Allowed");
    }

    const { id } = req.body;

    if (!id) return res.status(400).send("Missing 'id' parameter");

    try {
      const snapshot = await admin.firestore()
        .collection("users")
        .where("id", "==", id)
        .limit(1)
        .get();

      if (snapshot.empty) {
        return res.status(404).send("Item not found");
      }

      // 🔥 Delete matched document
      await snapshot.docs[0].ref.delete();

      return res.status(200).send("Item deleted successfully");
    } catch (err) {
      console.error("Delete error:", err);
      return res.status(500).send("Delete failed");
    }
  });
});
