import { TriangleWorkspace } from './TriangleWorkspace';
import { parseTriangleProject } from './triangleProjectFile';

export async function loadTafiWorkspace() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('size') === '214') {
    const [tafi, fleur, second, third] = await Promise.all([
      import('../../../../designs/tafi-organic/Tafi-214.kniterate-studio.json?raw'),
      import('../../../../designs/tafi-organic/Tafi-Fleur-214.kniterate-studio.json?raw'),
      import('../../../../designs/tafi-organic/Tafi-Fleur-II-214.kniterate-studio.json?raw'),
      import('../../../../designs/tafi-organic/Tafi-Fleur-III-214.kniterate-studio.json?raw'),
    ]);
    const editions = [
      { slug: 'tafi', name: 'Tafi', project: parseTriangleProject(JSON.parse(tafi.default)) },
      { slug: 'fleur', name: 'Fleur', project: parseTriangleProject(JSON.parse(fleur.default)) },
      { slug: 'fleur-ii', name: 'Fleur II', project: parseTriangleProject(JSON.parse(second.default)) },
      { slug: 'fleur-iii', name: 'Fleur III', project: parseTriangleProject(JSON.parse(third.default)) },
    ];
    const selected = editions.find(item => item.slug === params.get('edition')) ?? editions[0]!;
    return { default: () => <TriangleWorkspace id="tafi-organic" opened={selected.project} editions={editions} /> };
  }
  const file = await import('../../../../designs/tafi-organic/Tafi-full.kniterate-studio.json?raw');
  const project = parseTriangleProject(JSON.parse(file.default));
  return { default: () => <TriangleWorkspace id="tafi-organic" opened={project} /> };
}
