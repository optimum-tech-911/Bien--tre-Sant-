import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const EnergyFlow: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = 300;

    svg.selectAll('*').remove();

    const numberOfLines = 8;
    const colors = d3.scaleSequential(d3.interpolateYlGnBu).domain([0, numberOfLines]);

    const data = d3.range(numberOfLines).map((i) => ({
      id: i,
      offset: i * 0.5,
      speed: 0.002 + i * 0.001,
    }));

    const line = d3
      .line<any>()
      .curve(d3.curveBasis)
      .x((d) => d.x)
      .y((d) => d.y);

    let time = 0;

    const animate = () => {
      time += 1;

      const pathsData = data.map((d) => {
        const points = [] as { x: number; y: number }[];
        for (let x = 0; x <= width; x += 20) {
          const y =
            height / 2 +
            Math.sin(x * 0.01 + time * d.speed + d.offset) * 40 +
            Math.sin(x * 0.02 - time * d.speed * 0.5) * 20;
          points.push({ x, y });
        }
        return { id: d.id, path: points };
      });

      const paths = svg.selectAll<SVGPathElement, any>('path').data(pathsData, (d: any) => d.id);

      paths
        .enter()
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', (d) => colors(d.id))
        .attr('stroke-width', 2)
        .attr('opacity', 0.6)
        .merge(paths)
        .attr('d', (d) => line(d.path));

      paths.exit().remove();

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="w-full bg-sage-50 overflow-hidden relative h-[300px]">
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <h2 className="text-3xl md:text-4xl font-serif text-sage-800 text-center opacity-90 px-4">
          Remettre du mouvement là où l’énergie s’est figée
        </h2>
      </div>
      <svg ref={svgRef} className="w-full h-full opacity-50" />
    </div>
  );
};

export default EnergyFlow;
