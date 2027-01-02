import { readFileSync, readdirSync } from 'node:fs';
import ts from 'typescript';
import { expect, it } from 'vitest';

function walk(path: string, visit: (node: ts.Node) => void) {
  const file = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
  function read(node: ts.Node) {
    visit(node);
    ts.forEachChild(node, read);
  }
  read(file);
}

// Spec P22, I-19. Compare real matrix calls with the route inventories used to
// dispatch requests. The original dispatcher has no manifest. Its literal
// routes pair the path with the enclosing method and its two dynamic media
// branches are checked separately. The I-04 architecture test also seals it.
function inventory() {
  const root = 'apps/web/app/api/v1',
    server = 'apps/web/server',
    actual = new Set<string>();
  expect(
    readdirSync(root, { recursive: true, encoding: 'utf8' })
      .map((p) => p.replaceAll('\\', '/'))
      .filter((p) => /(^|\/)route\.[jt]sx?$/.test(p))
      .sort(),
  ).toEqual(['[...path]/route.ts', 'health/route.ts']);
  for (const path of ['[...path]', 'health']) {
    const methods: string[] = [];
    walk(root + '/' + path + '/route.ts', (n) => {
      if (
        ts.isFunctionDeclaration(n) &&
        n.name &&
        n.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
      )
        methods.push(n.name.text);
      if (
        ts.isVariableDeclaration(n) &&
        /^(GET|PUT|POST|PATCH|HEAD|OPTIONS|DELETE)$/.test(n.name.getText())
      )
        methods.push(n.name.getText());
    });
    expect(methods.sort()).toEqual(path === 'health' ? ['GET'] : ['GET', 'POST']);
  }
  actual.add('GET health');
  for (const name of readdirSync(server).filter((p) => p.endsWith('-api.ts'))) {
    walk(server + '/' + name, (n) => {
      if (ts.isPropertyAssignment(n) && ts.isStringLiteral(n.name) && /^[A-Z]+ /.test(n.name.text))
        actual.add(n.name.text);
    });
  }
  walk(server + '/api.ts', (n) => {
    if (ts.isIfStatement(n) && ts.isBlock(n.thenStatement)) {
      const prefix = n.expression.getText();
      if (
        prefix.startsWith("path[0] === 'photos'") ||
        prefix.startsWith("path[0] === 'ops' && path[1] === 'photos'")
      ) {
        const base = prefix.startsWith("path[0] === 'ops'") ? 'ops/photos/:id' : 'photos/:id';
        for (const branch of n.thenStatement.statements.filter(ts.isIfStatement)) {
          const test = branch.expression.getText();
          const method = test.match(/request\.method === '(\w+)'/)?.[1];
          if (!method) throw Error('Unclassified media operation');
          const suffix = test.match(/path\[2\] === '(\w+)'/)?.[1];
          actual.add(method + ' ' + base + (suffix ? '/' + suffix : ''));
        }
      }
    }
    if (!ts.isBinaryExpression(n) || n.left.getText() !== 'route' || !ts.isStringLiteral(n.right))
      return;
    let parent: ts.Node | undefined = n;
    while (parent) {
      if (ts.isIfStatement(parent) || ts.isVariableDeclaration(parent)) {
        const condition = ts.isIfStatement(parent) ? parent.expression : parent.initializer;
        const method = condition?.getText().match(/request\.method === '(\w+)'/)?.[1];
        if (method) {
          actual.add(method + ' ' + n.right.text);
          return;
        }
      }
      parent = parent.parent;
    }
    throw Error('Route needs an explicit method in the I-19 inventory');
  });
  return [...actual].sort();
}

it('I-19 every explicit v1 method and path runs in the HTTP role matrix', () => {
  const checks = new Map<string, string[]>();
  walk('tests/e2e/authorization.spec.ts', (n) => {
    if (!ts.isCallExpression(n) || n.expression.getText() !== 'f.check') return;
    const [operation, role] = n.arguments;
    if (!operation || !ts.isStringLiteral(operation) || !role || !ts.isStringLiteral(role))
      throw Error('Authorization matrix rows must declare the method, path and access level');
    checks.set(operation.text, [...(checks.get(operation.text) ?? []), role.text]);
  });
  expect([...checks.keys()].sort()).toEqual(inventory());
  // Both passkey operations have a public authentication branch and a separate
  // member-only registration branch, even though they share the same URLs.
  for (const path of ['options', 'verify'])
    expect(checks.get('POST auth/passkey/' + path)?.sort()).toEqual(['member', 'public']);
});
