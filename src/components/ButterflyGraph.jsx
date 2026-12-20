
import { useEffect } from "react";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  useNodesState,
  useEdgesState
} from "@xyflow/react";

import dagre from "@dagrejs/dagre";

import "@xyflow/react/dist/style.css";

// Category colors
const colors = {
  initial: "#A78BFA",
  society: "#34D399",
  economy: "#60A5FA",
  technology: "#C084FC",
  lifestyle: "#FBBF24",
  education: "#F472B6"
};

// Automatically organize graph nodes
function layoutGraph(nodes, edges) {
  const graph = new dagre.graphlib.Graph();

  graph.setDefaultEdgeLabel(() => ({}));

  graph.setGraph({
    rankdir: "LR",
    nodesep: 90,
    ranksep: 150,
    marginx: 50,
    marginy: 50
  });

  nodes.forEach(node => {
    graph.setNode(node.id, {
      width: 230,
      height: 115
    });
  });

  edges.forEach(edge => {
    graph.setEdge(edge.source, edge.target);
  });

  dagre.layout(graph);

  return nodes.map(node => {
    const position = graph.node(node.id);

    return {
      ...node,
      position: {
        x: position.x - 115,
        y: position.y - 57
      }
    };
  });
}

// Custom consequence node
function ConsequenceNode({ data }) {
  const color =
    colors[data.category] || "#A78BFA";

  return (
    <div
      onClick={() => data.onSelect(data)}
      style={{
        width: 230,
        minHeight: 105,
        padding: 15,
        background: "#191927",
        color: "white",
        border: `1px solid ${color}`,
        borderRadius: 14,
        cursor: "pointer",
        boxShadow: `0 0 22px ${color}25`,
        transition: "all 0.2s ease"
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{
          background: color,
          width: 9,
          height: 9,
          border: "2px solid #191927"
        }}
      />

      <div
        style={{
          color,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          marginBottom: 9
        }}
      >
        {data.category}
      </div>

      <div
        style={{
          fontWeight: 650,
          fontSize: 13,
          lineHeight: 1.5
        }}
      >
        {data.title}
      </div>

      <div
        style={{
          color: "#9999AD",
          fontSize: 10,
          marginTop: 12
        }}
      >
        {data.time}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        style={{
          background: color,
          width: 9,
          height: 9,
          border: "2px solid #191927"
        }}
      />
    </div>
  );
}

// Register custom nodes
const nodeTypes = {
  consequence: ConsequenceNode
};

export default function ButterflyGraph({
  initialNodes,
  initialEdges,
  onSelect
}) {
  const [nodes, setNodes, onNodesChange] =
    useNodesState([]);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState([]);

  // Update graph whenever a simulation changes
  useEffect(() => {
    const positionedNodes = layoutGraph(
      initialNodes,
      initialEdges
    );

    setNodes(
      positionedNodes.map(node => ({
        ...node,
        type: "consequence",
        data: {
          ...node,
          onSelect
        }
      }))
    );

    setEdges(
      initialEdges.map(edge => ({
        ...edge,
        type: "smoothstep",
        animated: true,
        style: {
          stroke: "#8B5CF6",
          strokeWidth: 2
        },
        labelStyle: {
          fill: "#A78BFA",
          fontSize: 10
        }
      }))
    );
  }, [
    initialNodes,
    initialEdges,
    onSelect,
    setNodes,
    setEdges
  ]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minHeight: 500,
        position: "relative",
        background: "#0B0B14"
      }}
    >

      {/* Category legend */}
      <div
        style={{
          position: "absolute",
          zIndex: 10,
          top: 15,
          left: 15,
          background: "#191927",
          border: "1px solid #303044",
          padding: 15,
          borderRadius: 12,
          color: "white",
          fontSize: 11
        }}
      >
        <div
          style={{
            marginBottom: 10,
            fontWeight: 700,
            letterSpacing: 1
          }}
        >
          CONSEQUENCE CATEGORIES
        </div>

        {Object.entries(colors).map(
          ([name, color]) => (
            <div
              key={name}
              style={{
                display: "flex",
                gap: 9,
                alignItems: "center",
                marginTop: 7
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: `0 0 8px ${color}`
                }}
              />

              <span style={{ color: "#C4C4D4" }}>
                {name.toUpperCase()}
              </span>
            </div>
          )
        )}
      </div>

      {/* Interactive graph */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.2
        }}
        minZoom={0.15}
        maxZoom={2}
        colorMode="dark"
        proOptions={{
          hideAttribution: true
        }}
      >
        <Background
          color="#29293D"
          gap={25}
          size={1}
        />

        <Controls
          position="bottom-right"
          showInteractive={false}
        />

        <MiniMap
          position="bottom-left"
          nodeColor={node =>
            colors[node.data?.category] || "#A78BFA"
          }
          maskColor="rgba(11,11,20,0.7)"
          style={{
            background: "#191927",
            border: "1px solid #303044"
          }}
        />

      </ReactFlow>
    </div>
  );
}
