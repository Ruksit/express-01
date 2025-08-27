import { Member } from "../../models/Members.js";

// Create Member
export const createMember = async (req, res, next) => {
  const { firstname, lastname, position } = req.body;

  if (!firstname || !lastname || !position) {
    const error = new Error("Firstname, lastname and position are required!");
    error.status = 400;
    return next(error);
  }

  try {
    const member = await Member.create({ firstname, lastname, position });
    res.status(201).json({
      error: false,
      member,
      message: "Member created successfully! ",
    });
  } catch (err) {
    next(err);
  }
};

//Get Members
export const getMembers = async (req, res, next) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.status(200).json({
      error: false,
      members,
      message: "All members retrieved successfully!",
    });
  } catch (err) {
    next(err);
  }
};

// Edit Member
export const editMember = async (req, res, next) => {
  const memberId = req.params.id;

  const { firstname, lastname, position } = req.body;

  try {
    const member = await Member.findOne({ _id: memberId });
    if (!member) {
      const error = new Error("Member not found!");
      error.status = 404;
      return next(error);
    }

    if (firstname) member.firstname = firstname;
    if (lastname) member.lastname = lastname;
    if (position) member.position = position;

    await member.save();

    res.status(200).json({
      error: false,
      member,
      message: "Member updated successfully!",
    });
  } catch (err) {
    next(err);
  }
};

// Delete Member
export const deleteMember = async (req, res, next) => {
  const memberId = req.params.id;

  try {
    const member = await Member.findOne({ _id: memberId });
    if (!member) {
      const error = new Error("Member not found");
      error.status = 404;
      return next(error);
    }
    await Member.deleteOne({ _id: memberId });
    res.status(200).json({
      error: false,
      message: "Member deleted sucessfully",
    });
  } catch (err) {
    next(err);
  }
};
