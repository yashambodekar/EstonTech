export interface RawMaterial {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface ProductionRequest {
  id: string;
  productName: string;
  productImage: string;
  requestedBy: string;
  requestedAt: Date;
  scheduledTime: number; // in hours
  deadline: Date;
  rawMaterials: RawMaterial[];
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'approved';
  points: number;
  acceptedAt?: Date;
  completedAt?: Date;
  approvedAt?: Date;
}

export interface Worker {
  id: string;
  name: string;
  avatar?: string;
  totalPoints: number;
  level: number;
  tasksCompleted: number;
  tasksPending: number;
  tasksInProgress: number;
  onTimeCompletion: number;
  averageCompletionTime: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: Date;
}