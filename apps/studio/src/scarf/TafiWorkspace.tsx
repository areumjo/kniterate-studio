import { TriangleWorkspace } from './TriangleWorkspace';
import { parseTriangleProject } from './triangleProjectFile';

export async function loadTafiWorkspace() {
  const compact = new URLSearchParams(window.location.search).get('size') === '214';
  const file = compact
    ? await import('../../../../designs/tafi-organic/Tafi-214.kniterate-studio.json?raw')
    : await import('../../../../designs/tafi-organic/Tafi-full.kniterate-studio.json?raw');
  const project = parseTriangleProject(JSON.parse(file.default));
  return { default: () => <TriangleWorkspace id="tafi-organic" opened={project} /> };
}
