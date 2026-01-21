import React, { useState, useEffect, useRef } from "react";
import {
  ChevronRight,
  ChevronDown,
  BookOpen,
  CheckCircle,
  Circle,
  ArrowLeft,
  GraduationCap,
  Lightbulb,
  FileText,
  Play,
  Star,
  Menu,
  X,
} from "lucide-react";
import katex from "katex";
import "katex/dist/katex.min.css";

// LaTeX rendering component
const Latex = ({ children, displayMode = false }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && children) {
      try {
        katex.render(children, containerRef.current, {
          displayMode,
          throwOnError: false,
          trust: true,
        });
      } catch (e) {
        containerRef.current.textContent = children;
      }
    }
  }, [children, displayMode]);

  return <span ref={containerRef} />;
};

// Helper to render text with inline LaTeX (text between $ signs)
const MathText = ({ children }) => {
  if (!children) return null;

  const parts = children.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("$") && part.endsWith("$")) {
          return <Latex key={i}>{part.slice(1, -1)}</Latex>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
};

// Course content data structure with LaTeX formulas and expanded descriptions
const courseData = {
  "Math 20C": {
    description: "Multivariable Calculus",
    isCore: true,
    chapters: [
      {
        id: 12,
        title: "Vector Geometry",
        sections: [
          {
            id: "12.1",
            title: "Vectors in the Plane",
            concepts: [
              {
                name: "Vector notation and representation",
                description:
                  "A vector is a mathematical object that has both magnitude (length) and direction. Unlike a scalar which is just a number, a vector tells us 'how much' and 'which way.' We write a vector $\\mathbf{v} = \\langle a, b \\rangle$ where $a$ and $b$ are the horizontal and vertical components. Geometrically, you can think of a vector as an arrow pointing from one point to another.",
              },
              {
                name: "Vector addition and scalar multiplication",
                description:
                  "Vector addition combines two vectors by placing them tip-to-tail: the sum $\\mathbf{u} + \\mathbf{v}$ goes from the start of $\\mathbf{u}$ to the end of $\\mathbf{v}$. Algebraically, for $\\mathbf{u} = \\langle u_1, u_2 \\rangle$ and $\\mathbf{v} = \\langle v_1, v_2 \\rangle$, we have $\\mathbf{u} + \\mathbf{v} = \\langle u_1 + v_1, u_2 + v_2 \\rangle$. Scalar multiplication stretches or shrinks a vector: $c\\mathbf{v} = \\langle cv_1, cv_2 \\rangle$.",
              },
              {
                name: "Magnitude and unit vectors",
                description:
                  "The magnitude (or length) of a vector measures how long it is. For $\\mathbf{v} = \\langle a, b \\rangle$, the magnitude is $\\|\\mathbf{v}\\| = \\sqrt{a^2 + b^2}$ (by the Pythagorean theorem). A unit vector has magnitude 1 and indicates pure direction. To find the unit vector in the direction of $\\mathbf{v}$, we normalize: $\\hat{\\mathbf{u}} = \\mathbf{v}/\\|\\mathbf{v}\\|$.",
              },
            ],
            keyFormulas: [
              "\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2}",
              "\\hat{\\mathbf{u}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}",
              "\\mathbf{v} = \\|\\mathbf{v}\\|\\langle \\cos\\theta, \\sin\\theta \\rangle",
            ],
            example: {
              problem:
                "Find the unit vector in the direction of $\\mathbf{v} = \\langle 3, 4 \\rangle$",
              solution:
                "$\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$. Therefore, $\\hat{\\mathbf{u}} = \\langle 3/5, 4/5 \\rangle$",
            },
          },
          {
            id: "12.2",
            title: "Vectors in Three Dimensions",
            concepts: [
              {
                name: "3D coordinate systems",
                description:
                  "Three-dimensional space extends our familiar 2D plane by adding a third axis. Points are written as $(x, y, z)$. The three coordinate planes divide space: the $xy$-plane (where $z=0$), the $xz$-plane (where $y=0$), and the $yz$-plane (where $x=0$). We use the right-hand rule to orient axes: if your fingers curl from $x$ to $y$, your thumb points toward $z$.",
              },
              {
                name: "Distance formula in 3D",
                description:
                  "The distance between two points in 3D is a natural extension of the 2D formula. For points $P_1(x_1, y_1, z_1)$ and $P_2(x_2, y_2, z_2)$, the distance is $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$. This follows from applying the Pythagorean theorem twice.",
              },
              {
                name: "Equation of a sphere",
                description:
                  "A sphere is the set of all points equidistant from a center point. If the center is $(a, b, c)$ and the radius is $r$, then a point $(x, y, z)$ lies on the sphere if and only if $(x-a)^2 + (y-b)^2 + (z-c)^2 = r^2$. This is simply the 3D distance formula set equal to $r$.",
              },
            ],
            keyFormulas: [
              "d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}",
              "(x-a)^2 + (y-b)^2 + (z-c)^2 = r^2",
            ],
            example: {
              problem:
                "Find the equation of a sphere with center $(1, -2, 3)$ and radius $4$",
              solution: "$(x-1)^2 + (y+2)^2 + (z-3)^2 = 16$",
            },
          },
          {
            id: "12.3",
            title: "Dot Product and the Angle Between Two Vectors",
            concepts: [
              {
                name: "Dot product definition",
                description:
                  "The dot product (or scalar product) takes two vectors and returns a single number. For $\\mathbf{u} = \\langle u_1, u_2, u_3 \\rangle$ and $\\mathbf{v} = \\langle v_1, v_2, v_3 \\rangle$, we define $\\mathbf{u} \\cdot \\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3$. This operation is fundamental for measuring angles and projections.",
              },
              {
                name: "Geometric interpretation",
                description:
                  "The dot product has a beautiful geometric meaning: $\\mathbf{u} \\cdot \\mathbf{v} = \\|\\mathbf{u}\\| \\|\\mathbf{v}\\| \\cos\\theta$, where $\\theta$ is the angle between the vectors. This tells us: if the dot product is positive, the angle is acute; if negative, obtuse; if zero, the vectors are perpendicular (orthogonal).",
              },
              {
                name: "Projections",
                description:
                  "A projection answers: 'How much of $\\mathbf{u}$ points in the direction of $\\mathbf{v}$?' The scalar projection (component) is $\\text{comp}_{\\mathbf{v}}\\mathbf{u} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{v}\\|}$. The vector projection gives the actual vector: $\\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{v}\\|^2}\\mathbf{v}$. Think of shining a light perpendicular to $\\mathbf{v}$ and seeing the shadow of $\\mathbf{u}$.",
              },
            ],
            keyFormulas: [
              "\\mathbf{u} \\cdot \\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3",
              "\\cos\\theta = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\| \\|\\mathbf{v}\\|}",
              "\\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{v}\\|^2}\\mathbf{v}",
            ],
            example: {
              problem:
                "Find the angle between $\\mathbf{u} = \\langle 1, 2, 2 \\rangle$ and $\\mathbf{v} = \\langle 3, 0, 4 \\rangle$",
              solution:
                "$\\mathbf{u} \\cdot \\mathbf{v} = 3 + 0 + 8 = 11$. $\\|\\mathbf{u}\\| = 3$, $\\|\\mathbf{v}\\| = 5$. So $\\cos\\theta = 11/15$, giving $\\theta = \\arccos(11/15) \\approx 42.8°$",
            },
          },
          {
            id: "12.4",
            title: "The Cross Product",
            concepts: [
              {
                name: "Cross product definition",
                description:
                  "The cross product takes two vectors in 3D and produces a third vector that is perpendicular to both. For $\\mathbf{u} = \\langle u_1, u_2, u_3 \\rangle$ and $\\mathbf{v} = \\langle v_1, v_2, v_3 \\rangle$: $\\mathbf{u} \\times \\mathbf{v} = \\langle u_2v_3 - u_3v_2, u_3v_1 - u_1v_3, u_1v_2 - u_2v_1 \\rangle$. The direction follows the right-hand rule: curl fingers from $\\mathbf{u}$ to $\\mathbf{v}$, thumb points along $\\mathbf{u} \\times \\mathbf{v}$.",
              },
              {
                name: "Geometric properties",
                description:
                  "The magnitude of the cross product equals the area of the parallelogram spanned by the two vectors: $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\| \\|\\mathbf{v}\\| \\sin\\theta$. If two vectors are parallel, their cross product is zero (no parallelogram area). Unlike the dot product, order matters: $\\mathbf{u} \\times \\mathbf{v} = -\\mathbf{v} \\times \\mathbf{u}$.",
              },
              {
                name: "Determinant formula",
                description:
                  "The cross product can be computed using a $3 \\times 3$ determinant: $\\mathbf{u} \\times \\mathbf{v} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ u_1 & u_2 & u_3 \\\\ v_1 & v_2 & v_3 \\end{vmatrix}$. Expand along the first row to get the formula.",
              },
            ],
            keyFormulas: [
              "\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\| \\|\\mathbf{v}\\| \\sin\\theta",
              "\\mathbf{u} \\times \\mathbf{v} = -\\mathbf{v} \\times \\mathbf{u}",
              "\\text{Area} = \\|\\mathbf{u} \\times \\mathbf{v}\\|",
            ],
            example: {
              problem:
                "Find $\\mathbf{u} \\times \\mathbf{v}$ where $\\mathbf{u} = \\langle 1, 2, 3 \\rangle$ and $\\mathbf{v} = \\langle 4, 5, 6 \\rangle$",
              solution:
                "$\\mathbf{u} \\times \\mathbf{v} = \\langle (2)(6)-(3)(5), (3)(4)-(1)(6), (1)(5)-(2)(4) \\rangle = \\langle -3, 6, -3 \\rangle$",
            },
          },
          {
            id: "12.5",
            title: "Planes in 3-Space",
            concepts: [
              {
                name: "Equation of a plane",
                description:
                  "A plane in 3D is determined by a point and a normal vector (perpendicular to the plane). If the normal is $\\mathbf{n} = \\langle a, b, c \\rangle$ and the plane passes through $P_0(x_0, y_0, z_0)$, then any point $(x, y, z)$ on the plane satisfies $a(x-x_0) + b(y-y_0) + c(z-z_0) = 0$. This simplifies to $ax + by + cz = d$.",
              },
              {
                name: "Finding normal vectors",
                description:
                  "The normal vector encodes the plane's orientation. Given the equation $ax + by + cz = d$, you can read off the normal directly: $\\mathbf{n} = \\langle a, b, c \\rangle$. If you have three points on a plane, find two vectors in the plane and take their cross product to get a normal.",
              },
              {
                name: "Distance from point to plane",
                description:
                  "The shortest distance from a point $P_1(x_1, y_1, z_1)$ to the plane $ax + by + cz = d$ is given by $D = \\frac{|ax_1 + by_1 + cz_1 - d|}{\\sqrt{a^2 + b^2 + c^2}}$. This uses the projection of a vector onto the normal direction.",
              },
            ],
            keyFormulas: [
              "ax + by + cz = d",
              "D = \\frac{|ax_1 + by_1 + cz_1 - d|}{\\sqrt{a^2 + b^2 + c^2}}",
            ],
            example: {
              problem:
                "Find the equation of the plane through $(1, 2, 3)$ with normal $\\mathbf{n} = \\langle 2, -1, 4 \\rangle$",
              solution:
                "$2(x-1) - 1(y-2) + 4(z-3) = 0 \\Rightarrow 2x - y + 4z = 12$",
            },
          },
          {
            id: "12.6",
            title: "A Survey of Quadric Surfaces",
            concepts: [
              {
                name: "Ellipsoids",
                description:
                  "An ellipsoid is a 3D analog of an ellipse, shaped like a stretched or squashed sphere. Its equation is $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1$, where $a$, $b$, $c$ are the semi-axes. Every cross-section (trace) parallel to a coordinate plane is an ellipse. When $a = b = c$, you get a sphere.",
              },
              {
                name: "Hyperboloids",
                description:
                  "Hyperboloids come in two types. A hyperboloid of one sheet $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = 1$ looks like a cooling tower - connected and saddle-shaped. A hyperboloid of two sheets $-\\frac{x^2}{a^2} - \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1$ has two separate pieces, like two bowls facing away from each other.",
              },
              {
                name: "Paraboloids and cones",
                description:
                  "An elliptic paraboloid $z = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}$ is bowl-shaped, opening upward. A hyperbolic paraboloid $z = \\frac{x^2}{a^2} - \\frac{y^2}{b^2}$ is saddle-shaped (like a Pringles chip). A cone $z^2 = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}$ has two nappes meeting at the origin.",
              },
            ],
            keyFormulas: [
              "\\text{Ellipsoid: } \\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1",
              "\\text{Paraboloid: } z = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}",
            ],
            example: {
              problem: "Identify: $x^2 + 4y^2 + 9z^2 = 36$",
              solution:
                "Dividing by 36: $\\frac{x^2}{36} + \\frac{y^2}{9} + \\frac{z^2}{4} = 1$. This is an ellipsoid with $a=6$, $b=3$, $c=2$.",
            },
          },
          {
            id: "12.7",
            title: "Cylindrical and Spherical Coordinates",
            concepts: [
              {
                name: "Cylindrical coordinates",
                description:
                  "Cylindrical coordinates $(r, \\theta, z)$ are polar coordinates in the $xy$-plane plus height. The conversions are $x = r\\cos\\theta$, $y = r\\sin\\theta$, $z = z$. Use cylindrical coordinates when your region has circular symmetry about the $z$-axis (like a cylinder or cone). Here $r \\geq 0$ and $0 \\leq \\theta < 2\\pi$.",
              },
              {
                name: "Spherical coordinates",
                description:
                  "Spherical coordinates $(\\rho, \\theta, \\phi)$ describe a point by its distance from the origin $\\rho$, the angle $\\theta$ in the $xy$-plane, and the angle $\\phi$ down from the positive $z$-axis. Conversions: $x = \\rho\\sin\\phi\\cos\\theta$, $y = \\rho\\sin\\phi\\sin\\theta$, $z = \\rho\\cos\\phi$. Ideal for spheres and cones centered at the origin.",
              },
              {
                name: "Converting between systems",
                description:
                  "Key relationships: $\\rho^2 = x^2 + y^2 + z^2 = r^2 + z^2$. Also $\\tan\\theta = y/x$ (same angle in cylindrical and spherical) and $\\cos\\phi = z/\\rho$. Choose coordinates based on the symmetry of your problem.",
              },
            ],
            keyFormulas: [
              "x = r\\cos\\theta, \\quad y = r\\sin\\theta",
              "x = \\rho\\sin\\phi\\cos\\theta, \\quad y = \\rho\\sin\\phi\\sin\\theta, \\quad z = \\rho\\cos\\phi",
              "\\rho^2 = x^2 + y^2 + z^2",
            ],
            example: {
              problem:
                "Convert $(2, 2, 2\\sqrt{3})$ from Cartesian to spherical",
              solution:
                "$\\rho = \\sqrt{4+4+12} = \\sqrt{20} = 2\\sqrt{5}$. $\\tan\\theta = 1 \\Rightarrow \\theta = \\pi/4$. $\\cos\\phi = \\frac{2\\sqrt{3}}{2\\sqrt{5}} \\Rightarrow \\phi = \\arccos\\sqrt{3/5}$",
            },
          },
        ],
      },
      {
        id: 13,
        title: "Calculus of Vector-Valued Functions",
        sections: [
          {
            id: "13.1",
            title: "Vector-Valued Functions",
            concepts: [
              {
                name: "Definition and notation",
                description:
                  "A vector-valued function $\\mathbf{r}(t) = \\langle f(t), g(t), h(t) \\rangle$ assigns a vector to each value of $t$. As $t$ varies, the tip of the position vector traces out a curve in space. You can also write this as $\\mathbf{r}(t) = f(t)\\mathbf{i} + g(t)\\mathbf{j} + h(t)\\mathbf{k}$.",
              },
              {
                name: "Domain and continuity",
                description:
                  "The domain of $\\mathbf{r}(t)$ is the intersection of the domains of all component functions. A vector function is continuous at $t = a$ if each component function is continuous there - no jumps, holes, or asymptotes in any component.",
              },
              {
                name: "Limits of vector functions",
                description:
                  "Limits work component-by-component: $\\lim_{t \\to a} \\mathbf{r}(t) = \\langle \\lim_{t \\to a} f(t), \\lim_{t \\to a} g(t), \\lim_{t \\to a} h(t) \\rangle$. The limit exists only if all three component limits exist.",
              },
            ],
            keyFormulas: [
              "\\mathbf{r}(t) = \\langle x(t), y(t), z(t) \\rangle",
              "\\lim_{t \\to a} \\mathbf{r}(t) = \\left\\langle \\lim_{t \\to a} x(t), \\lim_{t \\to a} y(t), \\lim_{t \\to a} z(t) \\right\\rangle",
            ],
            example: {
              problem:
                "Describe the curve $\\mathbf{r}(t) = \\langle \\cos t, \\sin t, t \\rangle$",
              solution:
                "This is a helix. Since $x^2 + y^2 = \\cos^2 t + \\sin^2 t = 1$, the curve winds around a cylinder of radius 1, rising as $t$ increases.",
            },
          },
          {
            id: "13.2",
            title: "Calculus of Vector-Valued Functions",
            concepts: [
              {
                name: "Derivatives",
                description:
                  "The derivative of a vector function is computed component-wise: $\\mathbf{r}'(t) = \\langle f'(t), g'(t), h'(t) \\rangle$. Geometrically, $\\mathbf{r}'(t)$ is a tangent vector to the curve at the point $\\mathbf{r}(t)$, pointing in the direction of motion.",
              },
              {
                name: "Integrals",
                description:
                  "Integration is also component-wise: $\\int \\mathbf{r}(t)\\,dt = \\langle \\int f(t)\\,dt, \\int g(t)\\,dt, \\int h(t)\\,dt \\rangle + \\mathbf{C}$, where $\\mathbf{C}$ is a constant vector. Definite integrals work similarly.",
              },
              {
                name: "Differentiation rules",
                description:
                  "Familiar rules extend to vector functions: $(\\mathbf{r} + \\mathbf{s})' = \\mathbf{r}' + \\mathbf{s}'$, $(c\\mathbf{r})' = c\\mathbf{r}'$, $(f\\mathbf{r})' = f'\\mathbf{r} + f\\mathbf{r}'$. For products: $(\\mathbf{r} \\cdot \\mathbf{s})' = \\mathbf{r}' \\cdot \\mathbf{s} + \\mathbf{r} \\cdot \\mathbf{s}'$ and $(\\mathbf{r} \\times \\mathbf{s})' = \\mathbf{r}' \\times \\mathbf{s} + \\mathbf{r} \\times \\mathbf{s}'$.",
              },
            ],
            keyFormulas: [
              "\\mathbf{r}'(t) = \\langle x'(t), y'(t), z'(t) \\rangle",
              "(\\mathbf{r} \\times \\mathbf{s})' = \\mathbf{r}' \\times \\mathbf{s} + \\mathbf{r} \\times \\mathbf{s}'",
            ],
            example: {
              problem:
                "Find $\\mathbf{r}'(t)$ for $\\mathbf{r}(t) = \\langle t^2, e^t, \\sin t \\rangle$",
              solution:
                "$\\mathbf{r}'(t) = \\langle 2t, e^t, \\cos t \\rangle$",
            },
          },
          {
            id: "13.3",
            title: "Arc Length and Speed",
            concepts: [
              {
                name: "Arc length formula",
                description:
                  "Arc length measures the distance traveled along a curve. For a curve $\\mathbf{r}(t)$ from $t=a$ to $t=b$: $L = \\int_a^b \\|\\mathbf{r}'(t)\\|\\,dt = \\int_a^b \\sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2}\\,dt$. This integrates the speed over time.",
              },
              {
                name: "Speed",
                description:
                  "Speed is the magnitude of velocity: $\\text{speed} = \\|\\mathbf{r}'(t)\\| = \\sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2}$. This is always non-negative and represents the instantaneous rate at which arc length is changing: $ds/dt = \\|\\mathbf{r}'(t)\\|$.",
              },
              {
                name: "Arc length parameterization",
                description:
                  "The arc length function $s(t) = \\int_a^t \\|\\mathbf{r}'(u)\\|\\,du$ measures distance traveled from the starting point. A curve is parameterized by arc length if $\\|\\mathbf{r}'(s)\\| = 1$ - you move one unit of distance per unit of parameter.",
              },
            ],
            keyFormulas: [
              "L = \\int_a^b \\|\\mathbf{r}'(t)\\|\\,dt",
              "\\text{Speed} = \\|\\mathbf{r}'(t)\\|",
              "\\frac{ds}{dt} = \\|\\mathbf{r}'(t)\\|",
            ],
            example: {
              problem:
                "Find the length of $\\mathbf{r}(t) = \\langle 3t, 4t, 0 \\rangle$ from $t=0$ to $t=2$",
              solution:
                "$\\mathbf{r}'(t) = \\langle 3, 4, 0 \\rangle$, so $\\|\\mathbf{r}'(t)\\| = 5$. Thus $L = \\int_0^2 5\\,dt = 10$",
            },
          },
          {
            id: "13.4",
            title: "Curvature",
            concepts: [
              {
                name: "Curvature definition",
                description:
                  "Curvature $\\kappa$ measures how sharply a curve bends at each point. Formally, $\\kappa = \\|d\\mathbf{T}/ds\\|$ where $\\mathbf{T}$ is the unit tangent vector and $s$ is arc length. A straight line has $\\kappa = 0$ everywhere; a circle of radius $r$ has constant curvature $\\kappa = 1/r$.",
              },
              {
                name: "Curvature formulas",
                description:
                  "Practical formulas for curvature: $\\kappa = \\frac{\\|\\mathbf{T}'(t)\\|}{\\|\\mathbf{r}'(t)\\|}$ or equivalently $\\kappa = \\frac{\\|\\mathbf{r}'(t) \\times \\mathbf{r}''(t)\\|}{\\|\\mathbf{r}'(t)\\|^3}$. The second formula is often easier since it doesn't require finding $\\mathbf{T}$ first.",
              },
              {
                name: "Principal unit normal",
                description:
                  "The principal unit normal $\\mathbf{N} = \\mathbf{T}'/\\|\\mathbf{T}'\\|$ points toward the center of the 'osculating circle' - the circle that best approximates the curve at that point. The radius of curvature is $R = 1/\\kappa$.",
              },
            ],
            keyFormulas: [
              "\\kappa = \\frac{\\|\\mathbf{r}' \\times \\mathbf{r}''\\|}{\\|\\mathbf{r}'\\|^3}",
              "\\mathbf{T} = \\frac{\\mathbf{r}'}{\\|\\mathbf{r}'\\|}",
              "\\mathbf{N} = \\frac{\\mathbf{T}'}{\\|\\mathbf{T}'\\|}",
              "R = \\frac{1}{\\kappa}",
            ],
            example: {
              problem:
                "Find curvature of $\\mathbf{r}(t) = \\langle \\cos t, \\sin t, 0 \\rangle$ (circle)",
              solution:
                "$\\mathbf{r}' = \\langle -\\sin t, \\cos t, 0 \\rangle$, $\\mathbf{r}'' = \\langle -\\cos t, -\\sin t, 0 \\rangle$. $\\mathbf{r}' \\times \\mathbf{r}'' = \\langle 0, 0, 1 \\rangle$. So $\\kappa = 1/1 = 1$",
            },
          },
          {
            id: "13.5",
            title: "Motion in 3-Space",
            concepts: [
              {
                name: "Position, velocity, acceleration",
                description:
                  "For a moving object, the position vector $\\mathbf{r}(t)$ tells where it is. Velocity $\\mathbf{v}(t) = \\mathbf{r}'(t)$ tells how fast and in what direction it's moving. Acceleration $\\mathbf{a}(t) = \\mathbf{r}''(t) = \\mathbf{v}'(t)$ tells how the velocity is changing.",
              },
              {
                name: "Tangential and normal components",
                description:
                  "Acceleration can be decomposed as $\\mathbf{a} = a_T\\mathbf{T} + a_N\\mathbf{N}$. The tangential component $a_T = d\\|\\mathbf{v}\\|/dt$ changes the speed. The normal component $a_N = \\kappa\\|\\mathbf{v}\\|^2$ changes the direction. A car speeding up has tangential acceleration; a car turning has normal acceleration.",
              },
              {
                name: "Projectile motion",
                description:
                  "Under gravity alone, a projectile has constant acceleration $\\mathbf{a} = \\langle 0, -g, 0 \\rangle$. With initial velocity $\\mathbf{v}_0 = \\langle v_0\\cos\\theta, v_0\\sin\\theta, 0 \\rangle$, the position is $\\mathbf{r}(t) = \\langle v_0\\cos\\theta \\cdot t, v_0\\sin\\theta \\cdot t - \\frac{1}{2}gt^2, 0 \\rangle$.",
              },
            ],
            keyFormulas: [
              "\\mathbf{v} = \\mathbf{r}'(t)",
              "\\mathbf{a} = \\mathbf{v}'(t)",
              "a_T = \\frac{\\mathbf{r}' \\cdot \\mathbf{r}''}{\\|\\mathbf{r}'\\|}",
              "a_N = \\frac{\\|\\mathbf{r}' \\times \\mathbf{r}''\\|}{\\|\\mathbf{r}'\\|}",
            ],
            example: {
              problem:
                "A particle has $\\mathbf{a}(t) = \\langle 0, -10, 0 \\rangle$, $\\mathbf{v}(0) = \\langle 3, 4, 0 \\rangle$, $\\mathbf{r}(0) = \\langle 0, 0, 0 \\rangle$. Find $\\mathbf{r}(t)$.",
              solution:
                "$\\mathbf{v}(t) = \\langle 3, 4-10t, 0 \\rangle$. $\\mathbf{r}(t) = \\langle 3t, 4t-5t^2, 0 \\rangle$",
            },
          },
        ],
      },
      {
        id: 14,
        title: "Differentiation in Several Variables",
        sections: [
          {
            id: "14.1",
            title: "Functions of Two or More Variables",
            concepts: [
              {
                name: "Multivariable functions",
                description:
                  "A function $f(x, y)$ takes two inputs and produces one output. Think of temperature depending on location, or elevation on a map. For three variables, $f(x, y, z)$ might represent pressure at each point in space. The function assigns a real number to each point in its domain.",
              },
              {
                name: "Domain and range",
                description:
                  "The domain $D \\subseteq \\mathbb{R}^2$ is the set of all valid inputs - points where the function is defined. Common restrictions: can't divide by zero, can't take square root of negative numbers, can't take log of non-positive numbers. The range is the set of all possible output values.",
              },
              {
                name: "Graphs and level curves",
                description:
                  "The graph of $z = f(x, y)$ is a surface in 3D space. Level curves (contours) are the curves $f(x, y) = c$ for constant $c$ - like contour lines on a topographic map. Points on the same level curve have the same function value.",
              },
            ],
            keyFormulas: ["z = f(x, y)", "\\text{Level curve: } f(x, y) = c"],
            example: {
              problem: "Find domain of $f(x, y) = \\sqrt{9 - x^2 - y^2}$",
              solution:
                "Need $9 - x^2 - y^2 \\geq 0$, so $x^2 + y^2 \\leq 9$. Domain is the disk of radius 3 centered at origin.",
            },
          },
          {
            id: "14.2",
            title: "Limits and Continuity in Several Variables",
            concepts: [
              {
                name: "Limits in multiple variables",
                description:
                  "The limit $\\lim_{(x,y) \\to (a,b)} f(x, y) = L$ means $f(x, y)$ approaches $L$ as $(x, y)$ approaches $(a, b)$ along every possible path. This is much stronger than single-variable limits - you can approach from infinitely many directions.",
              },
              {
                name: "Proving limits don't exist",
                description:
                  "To show a limit doesn't exist, find two paths to the point that give different limiting values. Common test paths: along axes ($y = 0$ or $x = 0$), along lines ($y = mx$), or along curves ($y = x^2$). If any two paths disagree, the limit DNE.",
              },
              {
                name: "Continuity",
                description:
                  "A function $f$ is continuous at $(a, b)$ if three conditions hold: (1) $f(a, b)$ is defined, (2) $\\lim_{(x,y) \\to (a,b)} f(x, y)$ exists, and (3) the limit equals the function value. Polynomials, rational functions (where defined), and compositions of continuous functions are continuous.",
              },
            ],
            keyFormulas: [
              "\\text{Continuous if } \\lim_{(x,y) \\to (a,b)} f(x, y) = f(a, b)",
            ],
            example: {
              problem:
                "Show $\\lim_{(x,y) \\to (0,0)} \\frac{xy}{x^2 + y^2}$ does not exist",
              solution:
                "Along $y = x$: limit $= \\frac{x^2}{2x^2} = \\frac{1}{2}$. Along $y = 0$: limit $= \\frac{0}{x^2} = 0$. Different values, so DNE.",
            },
          },
          {
            id: "14.3",
            title: "Partial Derivatives",
            concepts: [
              {
                name: "Definition",
                description:
                  "A partial derivative measures the rate of change of $f$ with respect to one variable while holding others constant. $f_x = \\partial f/\\partial x = \\lim_{h \\to 0} \\frac{f(x+h, y) - f(x, y)}{h}$. To compute $f_x$, treat $y$ as a constant and differentiate with respect to $x$ using single-variable rules.",
              },
              {
                name: "Higher order partials",
                description:
                  "Second partials include $f_{xx} = \\partial^2 f/\\partial x^2$ (differentiate twice with respect to $x$) and mixed partials $f_{xy} = \\partial^2 f/\\partial y \\partial x$. Clairaut's Theorem: if $f_{xy}$ and $f_{yx}$ are both continuous, then $f_{xy} = f_{yx}$ - the order doesn't matter.",
              },
              {
                name: "Geometric interpretation",
                description:
                  "The partial $f_x(a, b)$ is the slope of the tangent line to the surface $z = f(x, y)$ at $(a, b)$ in the $x$-direction (parallel to the $xz$-plane). Similarly, $f_y(a, b)$ is the slope in the $y$-direction.",
              },
            ],
            keyFormulas: [
              "f_x = \\frac{\\partial f}{\\partial x}",
              "f_{xy} = \\frac{\\partial^2 f}{\\partial y \\partial x}",
              "f_{xy} = f_{yx} \\text{ (Clairaut)}",
            ],
            example: {
              problem: "Find $f_x$ and $f_y$ for $f(x, y) = x^2y + \\sin(xy)$",
              solution: "$f_x = 2xy + y\\cos(xy)$. $f_y = x^2 + x\\cos(xy)$",
            },
          },
          {
            id: "14.4",
            title: "Differentiability and Tangent Planes",
            concepts: [
              {
                name: "Tangent plane equation",
                description:
                  "The tangent plane to $z = f(x, y)$ at $(a, b, f(a,b))$ is the plane that best approximates the surface near that point. Its equation is $z - z_0 = f_x(a, b)(x - a) + f_y(a, b)(y - b)$ where $z_0 = f(a, b)$.",
              },
              {
                name: "Differentiability",
                description:
                  "A function is differentiable at $(a, b)$ if it can be well-approximated by a linear function (the tangent plane) near that point. If partial derivatives exist and are continuous at $(a, b)$, then $f$ is differentiable there. Differentiability implies continuity.",
              },
              {
                name: "Linear approximation",
                description:
                  "Near $(a, b)$, we can approximate $f(x, y) \\approx L(x, y) = f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)$. This linearization is useful for estimating values and analyzing small changes.",
              },
            ],
            keyFormulas: [
              "z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)",
              "L(x,y) \\approx f(x,y)",
            ],
            example: {
              problem: "Find tangent plane to $z = x^2 + y^2$ at $(1, 1, 2)$",
              solution:
                "$f_x = 2x = 2$, $f_y = 2y = 2$ at $(1,1)$. Plane: $z - 2 = 2(x-1) + 2(y-1)$, i.e., $z = 2x + 2y - 2$",
            },
          },
          {
            id: "14.5",
            title: "The Gradient and Directional Derivatives",
            concepts: [
              {
                name: "Gradient vector",
                description:
                  "The gradient $\\nabla f = \\langle f_x, f_y, f_z \\rangle$ collects all partial derivatives into one vector. It points in the direction of steepest ascent - if you're on a hillside and want to climb most steeply, walk in the gradient direction. The gradient is perpendicular to level curves/surfaces.",
              },
              {
                name: "Directional derivative",
                description:
                  "The directional derivative $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$ measures the rate of change of $f$ in the direction of unit vector $\\mathbf{u}$. It tells you how fast $f$ changes if you walk in direction $\\mathbf{u}$.",
              },
              {
                name: "Properties of gradient",
                description:
                  "The maximum directional derivative is $\\|\\nabla f\\|$, achieved in the gradient direction. The minimum is $-\\|\\nabla f\\|$, in the opposite direction. The directional derivative is zero perpendicular to the gradient - along level curves, $f$ doesn't change.",
              },
            ],
            keyFormulas: [
              "\\nabla f = \\langle f_x, f_y, f_z \\rangle",
              "D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}",
              "\\text{Max rate} = \\|\\nabla f\\|",
            ],
            example: {
              problem:
                "Find $D_{\\mathbf{u}} f$ at $(1, 2)$ where $f = x^2y$, $\\mathbf{u} = \\langle 3/5, 4/5 \\rangle$",
              solution:
                "$\\nabla f = \\langle 2xy, x^2 \\rangle = \\langle 4, 1 \\rangle$ at $(1,2)$. $D_{\\mathbf{u}} f = \\langle 4, 1 \\rangle \\cdot \\langle 3/5, 4/5 \\rangle = 12/5 + 4/5 = 16/5$",
            },
          },
          {
            id: "14.6",
            title: "The Chain Rule",
            concepts: [
              {
                name: "Chain rule for paths",
                description:
                  "If $z = f(x, y)$ where $x = x(t)$ and $y = y(t)$, then $\\frac{dz}{dt} = f_x \\frac{dx}{dt} + f_y \\frac{dy}{dt}$. This tells you how $z$ changes along a parameterized path through the $xy$-plane.",
              },
              {
                name: "Chain rule for functions",
                description:
                  "If $z = f(x, y)$ with $x = x(s, t)$ and $y = y(s, t)$, then $\\frac{\\partial z}{\\partial s} = f_x \\frac{\\partial x}{\\partial s} + f_y \\frac{\\partial y}{\\partial s}$ and similarly for $\\partial z/\\partial t$. Draw a tree diagram to keep track of dependencies.",
              },
              {
                name: "Implicit differentiation",
                description:
                  "If $F(x, y) = 0$ implicitly defines $y$ as a function of $x$, then $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$. This extends to more variables: $\\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}$ when $F(x, y, z) = 0$.",
              },
            ],
            keyFormulas: [
              "\\frac{dz}{dt} = \\frac{\\partial z}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial z}{\\partial y}\\frac{dy}{dt}",
              "\\frac{dy}{dx} = -\\frac{F_x}{F_y}",
            ],
            example: {
              problem: "Let $z = xy^2$, $x = t^2$, $y = t$. Find $dz/dt$.",
              solution:
                "$\\partial z/\\partial x = y^2 = t^2$, $\\partial z/\\partial y = 2xy = 2t^3$. $dx/dt = 2t$, $dy/dt = 1$. So $dz/dt = t^2(2t) + 2t^3(1) = 4t^3$",
            },
          },
          {
            id: "14.7",
            title: "Optimization in Several Variables",
            concepts: [
              {
                name: "Critical points",
                description:
                  "A critical point occurs where $\\nabla f = \\mathbf{0}$ (both partial derivatives are zero) or where a partial derivative doesn't exist. These are the only places where local extrema can occur. Finding critical points is like finding where the tangent plane is horizontal.",
              },
              {
                name: "Second derivative test",
                description:
                  "At a critical point, compute the discriminant $D = f_{xx}f_{yy} - (f_{xy})^2$. If $D > 0$ and $f_{xx} > 0$: local minimum. If $D > 0$ and $f_{xx} < 0$: local maximum. If $D < 0$: saddle point. If $D = 0$: test is inconclusive.",
              },
              {
                name: "Global extrema",
                description:
                  "On a closed, bounded region, a continuous function attains its global max and min. To find them: (1) find all critical points inside the region, (2) check all boundary points, (3) compare values. The extreme value theorem guarantees extrema exist.",
              },
            ],
            keyFormulas: [
              "\\nabla f = \\mathbf{0} \\text{ at critical points}",
              "D = f_{xx} f_{yy} - (f_{xy})^2",
            ],
            example: {
              problem: "Find critical points of $f(x, y) = x^2 + y^2 - 2x$",
              solution:
                "$f_x = 2x - 2 = 0 \\Rightarrow x = 1$. $f_y = 2y = 0 \\Rightarrow y = 0$. Critical point: $(1, 0)$. $D = 4 > 0$, $f_{xx} = 2 > 0$ implies local min.",
            },
          },
          {
            id: "14.8",
            title: "Lagrange Multipliers",
            concepts: [
              {
                name: "Constrained optimization",
                description:
                  "Lagrange multipliers find extrema of $f(x, y)$ subject to a constraint $g(x, y) = c$. The method: solve the system $\\nabla f = \\lambda \\nabla g$ and $g(x, y) = c$. The scalar $\\lambda$ is the Lagrange multiplier.",
              },
              {
                name: "Geometric interpretation",
                description:
                  "At a constrained extremum, the level curve of $f$ is tangent to the constraint curve $g = c$. This means their gradients are parallel: $\\nabla f = \\lambda \\nabla g$. The multiplier $\\lambda$ tells you how sensitive the optimal value is to changes in the constraint.",
              },
              {
                name: "Multiple constraints",
                description:
                  "With two constraints $g = c$ and $h = d$, solve $\\nabla f = \\lambda \\nabla g + \\mu \\nabla h$ along with both constraint equations. Each constraint adds one multiplier. The solution lies where both constraint surfaces intersect.",
              },
            ],
            keyFormulas: [
              "\\nabla f = \\lambda \\nabla g",
              "f_x = \\lambda g_x, \\quad f_y = \\lambda g_y, \\quad g(x,y) = c",
            ],
            example: {
              problem: "Maximize $f(x, y) = xy$ subject to $x + y = 10$",
              solution:
                "$\\nabla f = \\langle y, x \\rangle$, $\\nabla g = \\langle 1, 1 \\rangle$. So $y = \\lambda$, $x = \\lambda$, giving $x = y$. From $x + y = 10$: $x = y = 5$. Max $= 25$.",
            },
          },
        ],
      },
      {
        id: 15,
        title: "Multiple Integration",
        sections: [
          {
            id: "15.1",
            title: "Integration in Two Variables",
            concepts: [
              {
                name: "Double integrals over rectangles",
                description:
                  "The double integral $\\iint_R f(x, y)\\,dA$ represents the signed volume between the surface $z = f(x, y)$ and the $xy$-plane over region $R$. It's defined as a limit of Riemann sums: partition $R$ into small rectangles, multiply function value by area, and sum.",
              },
              {
                name: "Iterated integrals",
                description:
                  "Over a rectangle $[a,b] \\times [c,d]$, we compute $\\iint_R f\\,dA = \\int_a^b \\int_c^d f(x, y)\\,dy\\,dx$. Evaluate from inside out: first integrate with respect to $y$ (treating $x$ as constant), then integrate the result with respect to $x$.",
              },
              {
                name: "Fubini's Theorem",
                description:
                  "If $f$ is continuous on a rectangle $R$, the double integral equals either iterated integral: $\\int_a^b \\int_c^d f\\,dy\\,dx = \\int_c^d \\int_a^b f\\,dx\\,dy$. This lets you choose the more convenient order of integration.",
              },
            ],
            keyFormulas: [
              "\\iint_R f\\,dA = \\int\\int f(x,y)\\,dy\\,dx",
              "\\text{Volume} = \\iint_R f(x,y)\\,dA",
            ],
            example: {
              problem: "Evaluate $\\int_0^1 \\int_0^2 xy\\,dy\\,dx$",
              solution:
                "$= \\int_0^1 \\left[\\frac{xy^2}{2}\\right]_0^2 dx = \\int_0^1 2x\\,dx = [x^2]_0^1 = 1$",
            },
          },
          {
            id: "15.2",
            title: "Double Integrals over More General Regions",
            concepts: [
              {
                name: "Type I regions",
                description:
                  "A Type I (vertically simple) region has the form $R = \\{(x, y): a \\leq x \\leq b, g_1(x) \\leq y \\leq g_2(x)\\}$. The $y$-bounds depend on $x$. Integrate as $\\int_a^b \\int_{g_1(x)}^{g_2(x)} f(x, y)\\,dy\\,dx$.",
              },
              {
                name: "Type II regions",
                description:
                  "A Type II (horizontally simple) region has the form $R = \\{(x, y): c \\leq y \\leq d, h_1(y) \\leq x \\leq h_2(y)\\}$. The $x$-bounds depend on $y$. Integrate as $\\int_c^d \\int_{h_1(y)}^{h_2(y)} f(x, y)\\,dx\\,dy$.",
              },
              {
                name: "Changing order of integration",
                description:
                  "Sometimes one order of integration is much easier than the other. To change order: (1) sketch the region, (2) determine new bounds by analyzing the region differently, (3) rewrite the integral. This technique is essential when one order gives an impossible integral.",
              },
            ],
            keyFormulas: [
              "\\text{Type I: } \\int_a^b \\int_{g_1(x)}^{g_2(x)} f\\,dy\\,dx",
              "\\text{Type II: } \\int_c^d \\int_{h_1(y)}^{h_2(y)} f\\,dx\\,dy",
            ],
            example: {
              problem:
                "Set up $\\iint_R xy\\,dA$ where $R$ is bounded by $y = x^2$ and $y = x$",
              solution:
                "Curves intersect at $(0,0)$ and $(1,1)$. As Type I: $\\int_0^1 \\int_{x^2}^{x} xy\\,dy\\,dx$",
            },
          },
          {
            id: "15.3",
            title: "Triple Integrals",
            concepts: [
              {
                name: "Definition",
                description:
                  "The triple integral $\\iiint_W f(x, y, z)\\,dV$ integrates a function over a 3D region $W$. When $f = 1$, it gives the volume of $W$. When $f$ represents density, it gives total mass. It's defined as a limit of sums over small boxes.",
              },
              {
                name: "Iterated triple integrals",
                description:
                  "Evaluate triple integrals by iterating: $\\iiint_W f\\,dV = \\int\\int\\int f(x, y, z)\\,dz\\,dy\\,dx$ with appropriate bounds. There are six possible orders of integration - choose based on the region's shape and the integrand.",
              },
              {
                name: "Applications",
                description:
                  "Volume: $V = \\iiint_W 1\\,dV$. Mass: $M = \\iiint_W \\rho(x,y,z)\\,dV$ where $\\rho$ is density. Center of mass: $\\bar{x} = \\frac{1}{M}\\iiint_W x\\rho\\,dV$. Triple integrals also compute moments of inertia and other physical quantities.",
              },
            ],
            keyFormulas: [
              "\\iiint_W f\\,dV = \\int\\int\\int f\\,dz\\,dy\\,dx",
              "\\text{Volume} = \\iiint_W 1\\,dV",
            ],
            example: {
              problem:
                "Find volume of region bounded by $z = 0$, $z = x + y$, $x + y \\leq 1$, $x \\geq 0$, $y \\geq 0$",
              solution:
                "$V = \\int_0^1 \\int_0^{1-x} \\int_0^{x+y} dz\\,dy\\,dx = \\int_0^1 \\int_0^{1-x} (x+y)\\,dy\\,dx = 1/6$",
            },
          },
          {
            id: "15.4",
            title:
              "Integration in Polar, Cylindrical, and Spherical Coordinates",
            concepts: [
              {
                name: "Polar coordinates",
                description:
                  "For regions with circular symmetry, use polar: $dA = r\\,dr\\,d\\theta$. The extra factor of $r$ comes from the Jacobian. Convert: $\\iint_R f(x,y)\\,dA = \\iint f(r\\cos\\theta, r\\sin\\theta)\\,r\\,dr\\,d\\theta$.",
              },
              {
                name: "Cylindrical coordinates",
                description:
                  "Cylindrical coordinates $(r, \\theta, z)$ are polar in the $xy$-plane plus height: $dV = r\\,dz\\,dr\\,d\\theta$. Use when the region has circular symmetry about the $z$-axis, like cylinders, cones, or paraboloids.",
              },
              {
                name: "Spherical coordinates",
                description:
                  "For spheres and cones centered at the origin: $dV = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$. The factor $\\rho^2 \\sin\\phi$ is the Jacobian. A sphere of radius $R$ has simple bounds: $0 \\leq \\rho \\leq R$, $0 \\leq \\phi \\leq \\pi$, $0 \\leq \\theta < 2\\pi$.",
              },
            ],
            keyFormulas: [
              "dA = r\\,dr\\,d\\theta",
              "dV = r\\,dz\\,dr\\,d\\theta \\text{ (cylindrical)}",
              "dV = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta \\text{ (spherical)}",
            ],
            example: {
              problem: "Find area of region $r \\leq 2\\cos\\theta$ (circle)",
              solution:
                "$A = \\int_0^{\\pi} \\int_0^{2\\cos\\theta} r\\,dr\\,d\\theta = \\int_0^{\\pi} 2\\cos^2\\theta\\,d\\theta = \\pi$",
            },
          },
          {
            id: "15.5",
            title: "Applications of Multiple Integrals",
            concepts: [
              {
                name: "Center of mass",
                description:
                  "For a 2D lamina with density $\\rho(x,y)$: mass $M = \\iint \\rho\\,dA$, and center of mass $(\\bar{x}, \\bar{y})$ where $\\bar{x} = \\frac{1}{M}\\iint x\\rho\\,dA$ and $\\bar{y} = \\frac{1}{M}\\iint y\\rho\\,dA$. For uniform density, this gives the centroid.",
              },
              {
                name: "Moments of inertia",
                description:
                  "Moment of inertia measures resistance to rotation. About the $x$-axis: $I_x = \\iint y^2 \\rho\\,dA$. About the $y$-axis: $I_y = \\iint x^2 \\rho\\,dA$. About the origin (polar): $I_0 = I_x + I_y = \\iint (x^2 + y^2)\\rho\\,dA$.",
              },
              {
                name: "Surface area",
                description:
                  "The surface area of $z = f(x, y)$ over region $R$ is $S = \\iint_R \\sqrt{1 + f_x^2 + f_y^2}\\,dA$. The integrand accounts for the surface being tilted relative to the $xy$-plane - steeper regions have more area.",
              },
            ],
            keyFormulas: [
              "\\bar{x} = \\frac{1}{M} \\iint x\\rho\\,dA",
              "S = \\iint \\sqrt{1 + f_x^2 + f_y^2}\\,dA",
            ],
            example: {
              problem:
                "Find centroid of region bounded by $y = 0$, $y = 1$, $x = 0$, $x = 2$ (uniform density)",
              solution:
                "By symmetry or calculation: $\\bar{x} = 1$, $\\bar{y} = 1/2$. Centroid is $(1, 1/2)$.",
            },
          },
          {
            id: "15.6",
            title: "Change of Variables",
            concepts: [
              {
                name: "Jacobian",
                description:
                  "The Jacobian $J = \\frac{\\partial(x,y)}{\\partial(u,v)} = \\begin{vmatrix} x_u & x_v \\\\ y_u & y_v \\end{vmatrix} = x_u y_v - x_v y_u$ measures how area changes under the transformation. It's the determinant of the matrix of partial derivatives.",
              },
              {
                name: "Change of variables formula",
                description:
                  "To transform an integral: $\\iint_R f(x,y)\\,dA = \\iint_S f(x(u,v), y(u,v))\\,|J|\\,du\\,dv$. The absolute value of the Jacobian scales the area element. Choose transformations that simplify the region or integrand.",
              },
              {
                name: "Common transformations",
                description:
                  "Polar: $x = r\\cos\\theta$, $y = r\\sin\\theta$, $|J| = r$. Spherical: $|J| = \\rho^2\\sin\\phi$. Linear transformations like $x = au + bv$, $y = cu + dv$ have constant Jacobian $|ad - bc|$.",
              },
            ],
            keyFormulas: ["J = x_u y_v - x_v y_u", "dA = |J|\\,du\\,dv"],
            example: {
              problem: "Find Jacobian for $x = u + v$, $y = u - v$",
              solution:
                "$J = \\begin{vmatrix} 1 & 1 \\\\ 1 & -1 \\end{vmatrix} = -1 - 1 = -2$. So $|J| = 2$.",
            },
          },
        ],
      },
      {
        id: 16,
        title: "Line and Surface Integrals",
        sections: [
          {
            id: "16.1",
            title: "Vector Fields",
            concepts: [
              {
                name: "Definition",
                description:
                  "A vector field $\\mathbf{F}(x, y, z) = \\langle P, Q, R \\rangle$ assigns a vector to each point in space. Examples include: velocity fields (wind, fluid flow), force fields (gravity, electromagnetism), and gradient fields. Visualize by drawing arrows at various points.",
              },
              {
                name: "Conservative fields",
                description:
                  "A vector field is conservative if $\\mathbf{F} = \\nabla f$ for some scalar potential function $f$. For conservative fields, work done is path-independent: $\\int_C \\mathbf{F} \\cdot d\\mathbf{r}$ depends only on endpoints. Gravity is conservative; friction is not.",
              },
              {
                name: "Test for conservative field",
                description:
                  "In 2D, $\\mathbf{F} = \\langle P, Q \\rangle$ is conservative iff $\\partial P/\\partial y = \\partial Q/\\partial x$ on a simply connected domain. In 3D, the condition is $\\text{curl } \\mathbf{F} = \\mathbf{0}$. These tests check if mixed partials of the potential are equal.",
              },
            ],
            keyFormulas: [
              "\\mathbf{F} = \\langle P, Q, R \\rangle",
              "\\text{Conservative: } \\mathbf{F} = \\nabla f",
              "\\text{Test: } P_y = Q_x \\text{ (2D)}",
            ],
            example: {
              problem:
                "Is $\\mathbf{F} = \\langle 2xy, x^2 \\rangle$ conservative?",
              solution:
                "$P_y = 2x$, $Q_x = 2x$. Since $P_y = Q_x$, yes it's conservative. $f(x,y) = x^2y$ works.",
            },
          },
          {
            id: "16.2",
            title: "Line Integrals",
            concepts: [
              {
                name: "Scalar line integral",
                description:
                  "The scalar line integral $\\int_C f\\,ds = \\int_a^b f(\\mathbf{r}(t)) \\|\\mathbf{r}'(t)\\|\\,dt$ integrates a function along a curve with respect to arc length. If $f$ represents linear density, the integral gives total mass. The $ds$ element accounts for the curve's parameterization.",
              },
              {
                name: "Vector line integral",
                description:
                  "The vector line integral $\\int_C \\mathbf{F} \\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t)) \\cdot \\mathbf{r}'(t)\\,dt$ measures work done by force $\\mathbf{F}$ along path $C$. The dot product picks out the component of $\\mathbf{F}$ tangent to the curve.",
              },
              {
                name: "Fundamental theorem for line integrals",
                description:
                  "If $\\mathbf{F} = \\nabla f$ is conservative, then $\\int_C \\mathbf{F} \\cdot d\\mathbf{r} = f(\\text{endpoint}) - f(\\text{startpoint})$. The integral depends only on endpoints, not the path. This is the multivariable analog of the Fundamental Theorem of Calculus.",
              },
            ],
            keyFormulas: [
              "\\int_C f\\,ds = \\int_a^b f(\\mathbf{r}(t)) \\|\\mathbf{r}'(t)\\|\\,dt",
              "\\int_C \\mathbf{F} \\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F} \\cdot \\mathbf{r}'\\,dt",
              "\\int_C \\nabla f \\cdot d\\mathbf{r} = f(B) - f(A)",
            ],
            example: {
              problem:
                "Evaluate $\\int_C \\mathbf{F} \\cdot d\\mathbf{r}$ where $\\mathbf{F} = \\langle y, x \\rangle$ along $y = x^2$ from $(0,0)$ to $(1,1)$",
              solution:
                "$\\mathbf{r}(t) = \\langle t, t^2 \\rangle$, $\\mathbf{r}'(t) = \\langle 1, 2t \\rangle$. $\\mathbf{F}(\\mathbf{r}(t)) = \\langle t^2, t \\rangle$. $\\int_0^1 (t^2 + 2t^2)\\,dt = \\int_0^1 3t^2\\,dt = 1$",
            },
          },
          {
            id: "16.3",
            title: "Conservative Vector Fields",
            concepts: [
              {
                name: "Finding potential functions",
                description:
                  "Given conservative $\\mathbf{F} = \\langle P, Q \\rangle$, find $f$ where $f_x = P$ and $f_y = Q$. Method: integrate $P$ with respect to $x$ to get $f = \\int P\\,dx + g(y)$. Then differentiate with respect to $y$ and match with $Q$ to find $g(y)$.",
              },
              {
                name: "Path independence",
                description:
                  "For conservative fields, $\\int_C \\mathbf{F} \\cdot d\\mathbf{r}$ depends only on endpoints. Equivalently, $\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = 0$ for any closed curve. This makes computing work easy: just evaluate the potential at endpoints.",
              },
              {
                name: "Simply connected domains",
                description:
                  "A domain is simply connected if every closed curve can be shrunk to a point without leaving the domain (no holes). On a simply connected domain, $P_y = Q_x$ implies $\\mathbf{F}$ is conservative. Domains with holes require extra caution.",
              },
            ],
            keyFormulas: [
              "f_x = P, \\quad f_y = Q",
              "\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = 0 \\text{ for conservative } \\mathbf{F}",
            ],
            example: {
              problem:
                "Find potential for $\\mathbf{F} = \\langle 2xy + z, x^2, x \\rangle$",
              solution:
                "$f_x = 2xy + z \\Rightarrow f = x^2y + xz + g(y,z)$. $f_y = x^2 \\Rightarrow g_y = 0 \\Rightarrow g = h(z)$. $f_z = x \\Rightarrow h'(z) = 0$. So $f = x^2y + xz$",
            },
          },
          {
            id: "16.4",
            title: "Parameterized Surfaces and Surface Integrals",
            concepts: [
              {
                name: "Surface parameterization",
                description:
                  "A parameterization $\\mathbf{G}(u, v) = \\langle x(u,v), y(u,v), z(u,v) \\rangle$ maps a region $D$ in the $uv$-plane to a surface $S$ in 3D. For example, a sphere can be parameterized using spherical angles $\\phi$ and $\\theta$.",
              },
              {
                name: "Normal vector",
                description:
                  "The tangent vectors $\\mathbf{T}_u = \\partial\\mathbf{G}/\\partial u$ and $\\mathbf{T}_v = \\partial\\mathbf{G}/\\partial v$ span the tangent plane. Their cross product $\\mathbf{n} = \\mathbf{T}_u \\times \\mathbf{T}_v$ is normal to the surface. The magnitude $\\|\\mathbf{n}\\|\\,du\\,dv$ gives the surface area element.",
              },
              {
                name: "Surface integral of scalar",
                description:
                  "The surface integral $\\iint_S f\\,dS = \\iint_D f(\\mathbf{G}(u,v)) \\|\\mathbf{T}_u \\times \\mathbf{T}_v\\|\\,du\\,dv$ integrates a function over a surface. When $f = 1$, this computes surface area.",
              },
            ],
            keyFormulas: [
              "\\mathbf{n} = \\mathbf{T}_u \\times \\mathbf{T}_v",
              "dS = \\|\\mathbf{T}_u \\times \\mathbf{T}_v\\|\\,du\\,dv",
              "\\iint_S f\\,dS = \\iint_D f\\,\\|\\mathbf{n}\\|\\,du\\,dv",
            ],
            example: {
              problem: "Find surface area of sphere $x^2 + y^2 + z^2 = 4$",
              solution:
                "Use spherical: $\\mathbf{G}(\\phi,\\theta) = \\langle 2\\sin\\phi\\cos\\theta, 2\\sin\\phi\\sin\\theta, 2\\cos\\phi \\rangle$. $\\|\\mathbf{n}\\| = 4\\sin\\phi$. $A = \\int_0^{2\\pi} \\int_0^{\\pi} 4\\sin\\phi\\,d\\phi\\,d\\theta = 16\\pi$",
            },
          },
          {
            id: "16.5",
            title: "Surface Integrals of Vector Fields",
            concepts: [
              {
                name: "Flux integral",
                description:
                  "The flux $\\iint_S \\mathbf{F} \\cdot d\\mathbf{S} = \\iint_S \\mathbf{F} \\cdot \\mathbf{n}\\,dS$ measures the flow of vector field $\\mathbf{F}$ through surface $S$. Think of water flowing through a net: the flux counts how much passes through per unit time.",
              },
              {
                name: "Orientation",
                description:
                  "A surface must be oriented - you choose which direction is 'positive' for the normal vector. For closed surfaces, outward is usually positive. Changing orientation flips the sign of flux. Non-orientable surfaces (like a Möbius strip) don't have a consistent normal.",
              },
              {
                name: "Calculation",
                description:
                  "Compute flux using parameterization: $\\iint_S \\mathbf{F} \\cdot d\\mathbf{S} = \\iint_D \\mathbf{F}(\\mathbf{G}(u,v)) \\cdot (\\mathbf{T}_u \\times \\mathbf{T}_v)\\,du\\,dv$. The cross product gives an oriented area element.",
              },
            ],
            keyFormulas: [
              "\\text{Flux} = \\iint_S \\mathbf{F} \\cdot \\mathbf{n}\\,dS",
              "\\iint_S \\mathbf{F} \\cdot d\\mathbf{S} = \\iint_D \\mathbf{F} \\cdot (\\mathbf{T}_u \\times \\mathbf{T}_v)\\,du\\,dv",
            ],
            example: {
              problem:
                "Find flux of $\\mathbf{F} = \\langle 0, 0, z \\rangle$ through $z = 4 - x^2 - y^2$ above $xy$-plane",
              solution:
                "Parameterize: $\\mathbf{G} = \\langle r\\cos\\theta, r\\sin\\theta, 4-r^2 \\rangle$. $\\mathbf{n} = \\langle 2r\\cos\\theta, 2r\\sin\\theta, r \\rangle$ (upward). Flux $= \\int_0^{2\\pi} \\int_0^2 (4-r^2)r\\,dr\\,d\\theta = 8\\pi$",
            },
          },
        ],
      },
      {
        id: 17,
        title: "Fundamental Theorems of Vector Analysis",
        sections: [
          {
            id: "17.1",
            title: "Green's Theorem",
            concepts: [
              {
                name: "Statement",
                description:
                  "Green's Theorem relates a line integral around a closed curve to a double integral over the enclosed region: $\\oint_C P\\,dx + Q\\,dy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA$. The curve $C$ must be positively oriented (counterclockwise).",
              },
              {
                name: "Circulation form",
                description:
                  "In vector notation: $\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_D (\\text{curl } \\mathbf{F}) \\cdot \\mathbf{k}\\,dA$. The line integral measures circulation around $C$; the double integral sums up the local rotation (curl) over the region.",
              },
              {
                name: "Flux form",
                description:
                  "Green's Theorem also has a flux version: $\\oint_C \\mathbf{F} \\cdot \\mathbf{n}\\,ds = \\iint_D \\text{div } \\mathbf{F}\\,dA = \\iint_D (P_x + Q_y)\\,dA$. This relates outward flux through $C$ to the divergence over $D$.",
              },
            ],
            keyFormulas: [
              "\\oint_C P\\,dx + Q\\,dy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA",
              "\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA",
            ],
            example: {
              problem:
                "Use Green's Theorem to evaluate $\\oint_C xy\\,dx + x^2\\,dy$ where $C$ is the unit circle",
              solution:
                "$Q_x - P_y = 2x - x = x$. $\\iint_D x\\,dA = 0$ by symmetry (since $D$ is a disk centered at origin).",
            },
          },
          {
            id: "17.2",
            title: "Stokes' Theorem",
            concepts: [
              {
                name: "Statement",
                description:
                  "Stokes' Theorem extends Green's Theorem to 3D: $\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S \\text{curl } \\mathbf{F} \\cdot d\\mathbf{S}$. Here $C$ is the boundary of surface $S$, with compatible orientation (right-hand rule: fingers along $C$, thumb toward $S$).",
              },
              {
                name: "Curl",
                description:
                  "The curl measures local rotation: $\\text{curl } \\mathbf{F} = \\nabla \\times \\mathbf{F} = \\langle R_y - Q_z, P_z - R_x, Q_x - P_y \\rangle$ for $\\mathbf{F} = \\langle P, Q, R \\rangle$. If you place a tiny paddle wheel in the field, curl tells how fast and which way it spins.",
              },
              {
                name: "Applications",
                description:
                  "Stokes' Theorem is useful when the surface integral is easier than the line integral, or vice versa. Key insight: the flux of curl through any surface bounded by $C$ gives the same answer. You can choose the most convenient surface.",
              },
            ],
            keyFormulas: [
              "\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}",
              "\\text{curl } \\mathbf{F} = \\nabla \\times \\mathbf{F}",
            ],
            example: {
              problem:
                "Find $\\text{curl } \\mathbf{F}$ for $\\mathbf{F} = \\langle yz, xz, xy \\rangle$",
              solution:
                "$\\text{curl } \\mathbf{F} = \\langle x - x, y - y, z - z \\rangle = \\langle 0, 0, 0 \\rangle$. $\\mathbf{F}$ is conservative!",
            },
          },
          {
            id: "17.3",
            title: "Divergence Theorem",
            concepts: [
              {
                name: "Statement",
                description:
                  "The Divergence Theorem relates flux through a closed surface to a triple integral: $\\iint_S \\mathbf{F} \\cdot d\\mathbf{S} = \\iiint_W \\text{div } \\mathbf{F}\\,dV$. Here $S$ is the closed boundary of region $W$, oriented outward.",
              },
              {
                name: "Divergence",
                description:
                  "The divergence $\\text{div } \\mathbf{F} = \\nabla \\cdot \\mathbf{F} = P_x + Q_y + R_z$ measures local expansion or compression. Positive divergence means the field is spreading out (source); negative means it's converging (sink).",
              },
              {
                name: "Applications",
                description:
                  "The Divergence Theorem often converts a hard surface integral into an easier volume integral. It's fundamental in physics: Gauss's law in electromagnetism, conservation of mass in fluid dynamics. It says total flux out equals total divergence inside.",
              },
            ],
            keyFormulas: [
              "\\iint_S \\mathbf{F} \\cdot d\\mathbf{S} = \\iiint_W (\\nabla \\cdot \\mathbf{F})\\,dV",
              "\\text{div } \\mathbf{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}",
            ],
            example: {
              problem:
                "Find flux of $\\mathbf{F} = \\langle x, y, z \\rangle$ through sphere $x^2 + y^2 + z^2 = 1$",
              solution:
                "$\\text{div } \\mathbf{F} = 1 + 1 + 1 = 3$. Flux $= \\iiint_W 3\\,dV = 3 \\cdot \\frac{4\\pi}{3} = 4\\pi$",
            },
          },
          {
            id: "17.4",
            title: "Summary and Connections",
            concepts: [
              {
                name: "Fundamental theorem hierarchy",
                description:
                  "All these theorems share a structure: they relate an integral over a boundary to an integral over the interior. The Fundamental Theorem of Calculus (1D), Green's Theorem (2D), and Stokes'/Divergence Theorem (3D) are all manifestations of the generalized Stokes' Theorem.",
              },
              {
                name: "When to use each theorem",
                description:
                  "Green's Theorem: 2D regions with closed curve boundaries. Stokes' Theorem: 3D surfaces with curve boundaries. Divergence Theorem: closed 3D surfaces bounding a solid region. Choose based on your setup and which integral is easier.",
              },
              {
                name: "Physical interpretations",
                description:
                  "Line integrals measure work or circulation. Surface integrals measure flux. Curl measures local rotation (vorticity). Divergence measures local expansion/compression (sources/sinks). These theorems connect local properties to global measurements.",
              },
            ],
            keyFormulas: [
              "\\int_a^b f'\\,dx = f(b) - f(a)",
              "\\oint \\mathbf{F} \\cdot d\\mathbf{r} = \\iint \\text{curl } \\mathbf{F} \\cdot d\\mathbf{S}",
              "\\iint \\mathbf{F} \\cdot d\\mathbf{S} = \\iiint \\text{div } \\mathbf{F}\\,dV",
            ],
            example: {
              problem: "Which theorem: flux through closed box?",
              solution:
                "Divergence Theorem: $\\iint_S \\mathbf{F} \\cdot d\\mathbf{S} = \\iiint_W \\text{div } \\mathbf{F}\\,dV$",
            },
          },
        ],
      },
    ],
  },
  Prerequisites: {
    description: "Review material from earlier courses",
    isCore: false,
    chapters: [
      {
        id: 11,
        title: "Parametric Equations, Polar Coordinates",
        sections: [
          {
            id: "11.1",
            title: "Parametric Equations",
            concepts: [
              {
                name: "Basic parametric curves",
                description:
                  "Parametric equations describe a curve by giving $x$ and $y$ as functions of a parameter $t$: $x = f(t)$, $y = g(t)$. As $t$ varies, the point $(x, y)$ traces out a curve. This representation is powerful for curves that aren't functions (like circles) or for describing motion.",
              },
            ],
            keyFormulas: ["\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}"],
            example: {
              problem: "Parameterize $y = x^2$",
              solution: "$x = t$, $y = t^2$",
            },
          },
          {
            id: "11.2",
            title: "Polar Coordinates",
            concepts: [
              {
                name: "Polar basics",
                description:
                  "Polar coordinates $(r, \\theta)$ describe a point by distance $r$ from the origin and angle $\\theta$ from the positive $x$-axis. Convert to Cartesian: $x = r\\cos\\theta$, $y = r\\sin\\theta$. Polar coordinates are natural for circular and spiral shapes, and for problems with rotational symmetry.",
              },
            ],
            keyFormulas: ["x = r\\cos\\theta", "y = r\\sin\\theta"],
            example: {
              problem: "Convert $(1, 1)$ to polar",
              solution: "$r = \\sqrt{2}$, $\\theta = \\pi/4$",
            },
          },
        ],
      },
    ],
  },
};

// Main App Component
export default function Math20CLearning() {
  const [currentView, setCurrentView] = useState("home");
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [completedSections, setCompletedSections] = useState(() => {
    return {};
  });
  const [expandedConcepts, setExpandedConcepts] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleComplete = (sectionId) => {
    setCompletedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const toggleConcept = (conceptId) => {
    setExpandedConcepts((prev) => ({
      ...prev,
      [conceptId]: !prev[conceptId],
    }));
  };

  const getTotalSections = () => {
    let total = 0;
    Object.values(courseData).forEach((category) => {
      category.chapters.forEach((ch) => {
        total += ch.sections.length;
      });
    });
    return total;
  };

  const getCompletedCount = () =>
    Object.values(completedSections).filter(Boolean).length;
  const progressPercent = Math.round(
    (getCompletedCount() / getTotalSections()) * 100,
  );

  // Home View - Minimal serif design
  const HomeView = () => (
    <div className="animate-fadeIn">
      {/* Hero Section - Minimal */}
      <div className="border-b border-stone-200 pb-12 mb-12">
        <p className="text-stone-400 text-sm tracking-widest uppercase mb-4">
          UCSD Mathematics
        </p>
        <h1
          className="text-5xl md:text-6xl font-light text-stone-900 mb-4"
          style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
        >
          Math 20C
        </h1>
        <p
          className="text-xl text-stone-500 font-light mb-8"
          style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
        >
          Multivariable Calculus
        </p>

        {/* Progress */}
        <div className="max-w-sm">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-stone-500">Progress</span>
            <span className="text-stone-700">
              {getCompletedCount()} of {getTotalSections()}
            </span>
          </div>
          <div className="h-1 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-stone-800 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      {Object.entries(courseData).map(([categoryName, category]) => (
        <div key={categoryName} className="mb-16">
          <h2
            className="text-2xl font-light text-stone-800 mb-2"
            style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
          >
            {categoryName}
          </h2>
          <p className="text-stone-400 text-sm mb-8">{category.description}</p>

          <div className="space-y-4">
            {category.chapters.map((chapter) => {
              const completedInChapter = chapter.sections.filter(
                (s) => completedSections[s.id],
              ).length;
              const chapterProgress = Math.round(
                (completedInChapter / chapter.sections.length) * 100,
              );

              return (
                <button
                  key={chapter.id}
                  onClick={() => {
                    setSelectedChapter(chapter);
                    setCurrentView("chapter");
                  }}
                  className="w-full group text-left p-6 bg-white border border-stone-200 hover:border-stone-400 transition-all duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-stone-400 tracking-widest">
                        CHAPTER {chapter.id}
                      </span>
                      <h3
                        className="text-lg text-stone-800 mt-1 group-hover:text-stone-600 transition-colors"
                        style={{
                          fontFamily:
                            'Georgia, Cambria, "Times New Roman", serif',
                        }}
                      >
                        {chapter.title}
                      </h3>
                      <p className="text-sm text-stone-400 mt-1">
                        {chapter.sections.length} sections
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {chapterProgress > 0 && (
                        <span className="text-xs text-stone-400">
                          {chapterProgress}%
                        </span>
                      )}
                      <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-stone-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  // Chapter View - Minimal serif design
  const ChapterView = () => (
    <div className="animate-fadeIn">
      <button
        onClick={() => setCurrentView("home")}
        className="flex items-center gap-2 text-stone-400 hover:text-stone-600 mb-12 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">All chapters</span>
      </button>

      <div className="border-b border-stone-200 pb-8 mb-8">
        <span className="text-xs text-stone-400 tracking-widest">
          CHAPTER {selectedChapter.id}
        </span>
        <h1
          className="text-4xl font-light text-stone-900 mt-2"
          style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
        >
          {selectedChapter.title}
        </h1>
      </div>

      <div className="space-y-2">
        {selectedChapter.sections.map((section, idx) => (
          <button
            key={section.id}
            onClick={() => {
              setSelectedSection(section);
              setCurrentView("section");
            }}
            className="w-full group flex items-center gap-6 p-5 hover:bg-stone-50 transition-colors border-b border-stone-100"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                completedSections[section.id]
                  ? "bg-stone-800 text-white"
                  : "border border-stone-300 text-stone-400 group-hover:border-stone-400"
              }`}
            >
              {completedSections[section.id] ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <span
                  className="text-sm"
                  style={{
                    fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
                  }}
                >
                  {idx + 1}
                </span>
              )}
            </div>
            <div className="flex-1 text-left">
              <span className="text-xs text-stone-400">{section.id}</span>
              <h3
                className="text-stone-700 group-hover:text-stone-900 transition-colors"
                style={{
                  fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
                }}
              >
                {section.title}
              </h3>
            </div>
            <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-stone-500 group-hover:translate-x-1 transition-all" />
          </button>
        ))}
      </div>
    </div>
  );

  // Section View - Minimal serif design with LaTeX
  const SectionView = () => (
    <div className="animate-fadeIn">
      <button
        onClick={() => setCurrentView("chapter")}
        className="flex items-center gap-2 text-stone-400 hover:text-stone-600 mb-12 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Chapter {selectedChapter.id}</span>
      </button>

      {/* Section Header */}
      <div className="border-b border-stone-200 pb-8 mb-10">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs text-stone-400 tracking-widest">
              SECTION {selectedSection.id}
            </span>
            <h1
              className="text-3xl md:text-4xl font-light text-stone-900 mt-2"
              style={{
                fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
              }}
            >
              {selectedSection.title}
            </h1>
          </div>
          <button
            onClick={() => toggleComplete(selectedSection.id)}
            className={`flex items-center gap-2 px-4 py-2 border transition-all ${
              completedSections[selectedSection.id]
                ? "bg-stone-800 text-white border-stone-800"
                : "border-stone-300 text-stone-600 hover:border-stone-400"
            }`}
          >
            {completedSections[selectedSection.id] ? (
              <>
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm">Completed</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                <span className="text-sm">Mark complete</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Key Concepts */}
      <div className="mb-12">
        <h2 className="text-xs text-stone-400 tracking-widest mb-6">
          KEY CONCEPTS
        </h2>
        <div className="space-y-3">
          {selectedSection.concepts.map((concept, idx) => {
            const conceptId = `${selectedSection.id}-${idx}`;
            const isExpanded = expandedConcepts[conceptId];
            return (
              <div key={idx} className="border border-stone-200">
                <button
                  onClick={() => toggleConcept(conceptId)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-stone-50 transition-colors"
                >
                  <span
                    className="text-stone-800"
                    style={{
                      fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
                    }}
                  >
                    {concept.name}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5 text-stone-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-stone-400" />
                  )}
                </button>
                {isExpanded && (
                  <div className="px-5 pb-5 pt-0">
                    <div
                      className="text-stone-600 leading-relaxed bg-stone-50 p-5"
                      style={{
                        fontFamily:
                          'Georgia, Cambria, "Times New Roman", serif',
                      }}
                    >
                      <MathText>{concept.description}</MathText>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Key Formulas */}
      <div className="mb-12">
        <h2 className="text-xs text-stone-400 tracking-widest mb-6">
          KEY FORMULAS
        </h2>
        <div className="bg-stone-900 p-8">
          <div className="space-y-4">
            {selectedSection.keyFormulas.map((formula, idx) => (
              <div
                key={idx}
                className="text-xl text-center py-3 text-stone-100"
              >
                <Latex displayMode>{formula}</Latex>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Example */}
      <div className="mb-12">
        <h2 className="text-xs text-stone-400 tracking-widest mb-6">
          WORKED EXAMPLE
        </h2>
        <div className="border border-stone-200">
          <div className="bg-stone-50 border-b border-stone-200 p-6">
            <span className="text-xs text-stone-400 tracking-widest">
              PROBLEM
            </span>
            <p
              className="text-stone-800 mt-2"
              style={{
                fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
              }}
            >
              <MathText>{selectedSection.example.problem}</MathText>
            </p>
          </div>
          <div className="p-6">
            <span className="text-xs text-stone-400 tracking-widest">
              SOLUTION
            </span>
            <p
              className="text-stone-700 mt-2 leading-relaxed"
              style={{
                fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
              }}
            >
              <MathText>{selectedSection.example.solution}</MathText>
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 pt-4 border-t border-stone-200">
        {(() => {
          const currentIdx = selectedChapter.sections.findIndex(
            (s) => s.id === selectedSection.id,
          );
          const prevSection = selectedChapter.sections[currentIdx - 1];
          const nextSection = selectedChapter.sections[currentIdx + 1];

          return (
            <>
              {prevSection && (
                <button
                  onClick={() => setSelectedSection(prevSection)}
                  className="flex-1 flex items-center justify-center gap-2 py-4 px-4 border border-stone-200 hover:border-stone-400 text-stone-600 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              )}
              {nextSection && (
                <button
                  onClick={() => setSelectedSection(nextSection)}
                  className="flex-1 flex items-center justify-center gap-2 py-4 px-4 bg-stone-800 hover:bg-stone-700 text-white transition-colors"
                >
                  <span>Next Section</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </>
          );
        })()}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>

      {/* Header - Minimal */}
      <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <button
            onClick={() => {
              setCurrentView("home");
              setSelectedChapter(null);
              setSelectedSection(null);
            }}
            className="hover:opacity-70 transition-opacity"
          >
            <span
              className="text-lg text-stone-800"
              style={{
                fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
              }}
            >
              Math 20C
            </span>
          </button>

          <div className="text-sm text-stone-400">
            {getCompletedCount()}/{getTotalSections()}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-6 py-12">
        {currentView === "home" && <HomeView />}
        {currentView === "chapter" && selectedChapter && <ChapterView />}
        {currentView === "section" && selectedSection && <SectionView />}
      </main>

      {/* Footer - Minimal */}
      <footer className="border-t border-stone-200 mt-16">
        <div className="max-w-3xl mx-auto px-6 py-8 text-center">
          <p
            className="text-sm text-stone-400"
            style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}
          >
            Based on <em>Calculus: Early Transcendentals</em>, 4th Edition
          </p>
        </div>
      </footer>
    </div>
  );
}
