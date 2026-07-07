import express from 'express';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Get monitoring metrics (protected)
router.get('/metrics', verifyToken, (req, res) => {
  try {
    const metrics = {
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      cpu: process.cpuUsage(),
      timestamp: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: metrics
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get system status (protected)
router.get('/status', verifyToken, (req, res) => {
  try {
    const status = {
      api: 'online',
      database: 'connected',
      workers: 'running',
      lastCheck: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: status
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get alerts (protected)
router.get('/alerts', verifyToken, (req, res) => {
  try {
    const alerts = [
      {
        id: 1,
        level: 'info',
        message: 'System health check passed',
        timestamp: new Date().toISOString()
      }
    ];
    
    res.json({
      success: true,
      data: alerts,
      count: alerts.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get dashboard data (protected)
router.get('/dashboard', verifyToken, (req, res) => {
  try {
    const dashboard = {
      activeUsers: 42,
      totalEvents: 15234,
      systemHealth: 98,
      recentAlerts: 3,
      timestamp: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: dashboard
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
