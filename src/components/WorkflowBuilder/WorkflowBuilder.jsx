import { useState, useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Card, Button } from '../common';

const nodeTypes = {
  start: { label: 'Start', color: '#10b981' },
  approval: { label: 'Approval', color: '#3b82f6' },
  review: { label: 'Review', color: '#8b5cf6' },
  notify: { label: 'Notify', color: '#f59e0b' },
  publish: { label: 'Publish', color: '#ef4444' },
  end: { label: 'End', color: '#6b7280' },
};

export const WorkflowBuilder = ({ workflow, onSave }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(workflow?.nodes || []);
  const [edges, setEdges, onEdgesChange] = useEdgesState(workflow?.edges || []);
  const [selectedNode, setSelectedNode] = useState(null);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = (type) => {
    const newNode = {
      id: `${type}-${Date.now()}`,
      type: 'default',
      position: {
        x: Math.random() * 400,
        y: Math.random() * 400,
      },
      data: {
        label: nodeTypes[type].label,
      },
      style: {
        background: nodeTypes[type].color,
        color: 'white',
        border: '1px solid #222',
        borderRadius: '8px',
        padding: '10px',
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const handleSave = () => {
    if (onSave) {
      onSave({ nodes, edges });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[600px]">
      <Card className="lg:col-span-1">
        <h3 className="text-lg font-semibold mb-4">Workflow Elements</h3>
        <div className="space-y-2">
          {Object.entries(nodeTypes).map(([type, config]) => (
            <button
              key={type}
              onClick={() => addNode(type)}
              className="w-full px-4 py-2 text-left rounded-lg border-2 border-gray-300 dark:border-gray-600 hover:border-primary-500 transition-colors"
              style={{
                borderLeftWidth: '4px',
                borderLeftColor: config.color,
              }}
            >
              {config.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <h4 className="font-semibold mb-2">Actions</h4>
          <div className="space-y-2">
            <Button onClick={handleSave} className="w-full" size="sm">
              Save Workflow
            </Button>
            <Button
              onClick={() => {
                setNodes([]);
                setEdges([]);
              }}
              variant="danger"
              className="w-full"
              size="sm"
            >
              Clear All
            </Button>
          </div>
        </div>

        {selectedNode && (
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Node Properties</h4>
            <div className="space-y-2">
              <div>
                <label className="text-sm font-medium">Label</label>
                <input
                  type="text"
                  className="input-field"
                  value={selectedNode.data.label}
                  onChange={(e) => {
                    setNodes((nds) =>
                      nds.map((node) =>
                        node.id === selectedNode.id
                          ? { ...node, data: { ...node.data, label: e.target.value } }
                          : node
                      )
                    );
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </Card>

      <div className="lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedNode(node)}
          fitView
        >
          <Controls />
          <MiniMap />
          <Background variant="dots" gap={12} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
};
