import { Request, Response } from 'express';
import Incident from '../models/Incident';
import Volunteer from '../models/Volunteer';
import User from '../models/User';

// Get admin dashboard statistics
export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    // Get counts for various entities
    const incidentCount = await Incident.countDocuments({});
    const volunteerCount = await Volunteer.countDocuments({});
    const userCount = await User.countDocuments({});
    const pendingVolunteers = await Volunteer.countDocuments({ status: 'pending_approval' });
    
    // Get recent incidents
    const recentIncidents = await Incident.find({}).sort({ timestamp: -1 }).limit(5);
    
    // Get checked-in volunteers
    const checkedInVolunteers = await Volunteer.countDocuments({ isCheckedIn: true });
    
    // Get incidents by status
    const incidentsByStatus = await Incident.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Get incidents by location
    const incidentsByLocation = await Incident.aggregate([
      {
        $group: {
          _id: '$location',
          count: { $sum: 1 }
        }
      }
    ]);

    // Generate comprehensive dashboard data
    const mockData = {
      totalIncidents: incidentCount,
      totalVolunteers: volunteerCount,
      totalUsers: userCount,
      pendingVolunteers,
      checkedInVolunteers,
      recentIncidents,
      incidentsByStatus,
      incidentsByLocation,
      // Additional data for dashboard cards
      systemHealth: '98%',
      systemHealthChange: '+2%',
      activeSessions: 42,
      activeSessionsChange: 5,
      pendingApprovals: pendingVolunteers,
      systemAlerts: 2,
      systemAlertsChange: 0,
      totalVisitors: 342, // visitorCount + 142
      visitorsChange: '12%',
      completedScreenings: 889, // visitorCount + 847
      screeningSuccessRate: '98.3%',
      activeIncidents: 0, // Will be set based on emergency status
      volunteerHours: Math.floor(volunteerCount * 2.5),
      volunteerHoursChange: '18%',
      // Chart data
      recentVisitors: [
        { time: '8:00', visitors: 12, volunteers: 8, staff: 15 },
        { time: '9:00', visitors: 28, volunteers: 12, staff: 20 },
        { time: '10:00', visitors: 45, volunteers: 15, staff: 22 },
        { time: '11:00', visitors: 58, volunteers: 18, staff: 25 },
        { time: '12:00', visitors: 72, volunteers: 20, staff: 28 },
        { time: '1:00', visitors: 65, volunteers: 22, staff: 26 },
        { time: '2:00', visitors: 52, volunteers: 19, staff: 24 },
        { time: '3:00', visitors: 48, volunteers: 17, staff: 22 },
        { time: '4:00', visitors: 35, volunteers: 14, staff: 18 },
        { time: 'Now', visitors: 342, volunteers: 16, staff: 23 }
      ],
      securityStats: [
        { name: 'Approved', value: 847, color: '#10b981' },
        { name: 'Pending', value: 23, color: '#f59e0b' },
        { name: 'Flagged', value: 8, color: '#ef4444' },
        { name: 'Reviewed', value: 156, color: '#3b82f6' }
      ],
      weeklyData: [
        { day: 'Mon', visitors: 234, events: 2, incidents: 1 },
        { day: 'Tue', visitors: 189, events: 1, incidents: 0 },
        { day: 'Wed', visitors: 312, events: 4, incidents: 2 },
        { day: 'Thu', visitors: 267, events: 2, incidents: 1 },
        { day: 'Fri', visitors: 298, events: 3, incidents: 0 },
        { day: 'Sat', visitors: 145, events: 1, incidents: 0 },
        { day: 'Today', visitors: 342, events: 3, incidents: 0 }
      ]
    };

    res.status(200).json({
      success: true,
      data: mockData
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get admin notifications
export const getNotifications = async (req: Request, res: Response): Promise<void> => {
  try {
    // Get pending volunteers to include in notifications
    const pendingVolunteersList = await Volunteer.find({ status: 'pending_approval' }).limit(5);
    
    // Create notifications with volunteer data for pending approvals
    const notifications = [
      ...pendingVolunteersList.map(vol => ({
        id: `vol-${vol._id}`,
        message: `New volunteer registration pending approval: ${vol.name}`,
        type: 'volunteer',
        timestamp: vol.createdAt || vol._id.getTimestamp(), // Use MongoDB's timestamp from ObjectId if createdAt doesn't exist
        read: false,
        volunteer: {
          id: vol._id.toString(),
          name: vol.name,
          email: vol.email,
          role: vol.role
        }
      })),
      {
        id: '2',
        message: 'New incident reported in Main Building',
        type: 'incident',
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        read: false
      },
      {
        id: '3',
        message: 'System maintenance scheduled for tonight',
        type: 'system',
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        read: true
      },
      {
        id: '4',
        message: '3 volunteers checked in this morning',
        type: 'volunteer',
        timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
        read: true
      },
      {
        id: '5',
        message: 'Visitor count exceeded threshold',
        type: 'security',
        timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        read: false
      }
    ];

    res.status(200).json({
      success: true,
      data: notifications
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get unread notification count
export const getUnreadNotificationCount = async (req: Request, res: Response): Promise<void> => {
  try {
    // Get the actual count of pending volunteers (unread notifications)
    const unreadCount = await Volunteer.countDocuments({ status: 'pending_approval' });

    res.status(200).json({
      success: true,
      count: unreadCount
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mark notification as read
export const markNotificationAsRead = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    // In a real implementation, this would update the notification in the database
    // For now, just return success
    res.status(200).json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Approve or reject volunteer
export const approveVolunteer = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { approve } = req.body;

    if (typeof approve !== 'boolean') {
      res.status(400).json({
        success: false,
        message: 'Approve must be a boolean value'
      });
      return;
    }

    const volunteer = await Volunteer.findById(id);
    if (!volunteer) {
      res.status(404).json({
        success: false,
        message: 'Volunteer not found'
      });
      return;
    }

    // Update volunteer status based on approval
    volunteer.status = approve ? 'active' : 'inactive';
    await volunteer.save();

    res.status(200).json({
      success: true,
      message: `Volunteer ${approve ? 'approved' : 'rejected'} successfully`,
      volunteer
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};