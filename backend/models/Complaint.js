import mongoose from 'mongoose';

const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      required: true,
      enum: ['Pending', 'In Progress', 'Resolved'],
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    note: {
      type: String,
    },
  },
  {
    _id: false,
  }
);

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Hostel',
        'Academics',
        'Facilities',
        'Other',
        'Hostel & Mess',
        'Academics & Examination',
        'Library & Study Spaces',
        'Campus Facilities & Civil',
        'IT Services & WiFi',
        'Security & Transport',
        'General Administration',
      ],
    },
    status: {
      type: String,
      required: true,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending',
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    resolutionNote: {
      type: String,
      trim: true,
    },
    attachments: [
      {
        url: { type: String, required: true },
        type: { type: String, enum: ['image', 'video'], required: true },
        mimeType: { type: String },
        name: { type: String },
        size: { type: Number },
      },
    ],
    upvotes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    priority: {
      type: String,
      enum: ['Normal', 'High', 'Urgent'],
      default: 'Normal',
    },
    statusHistory: [statusHistorySchema],
  },
  {
    timestamps: true,
  }
);

complaintSchema.pre('save', function (next) {
  if (this.isNew || this.isModified('status')) {
    const existingEntry = this.statusHistory.find(
      (entry) => entry.status === this.status
    );
    if (!existingEntry) {
      this.statusHistory.push({
        status: this.status,
        changedAt: new Date(),
      });
    }
  }
  next();
});

const Complaint = mongoose.model('Complaint', complaintSchema);

export default Complaint;
