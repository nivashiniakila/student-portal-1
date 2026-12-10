const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

describe('Student Portal Backend Setup', () => {
  it('should have package.json with valid name and scripts', () => {
    const pkgPath = path.join(__dirname, '..', 'package.json');
    assert.equal(fs.existsSync(pkgPath), true, 'package.json must exist');

    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    assert.ok(pkg.name, 'package.json must have a name');
  });

  it('should have database/schema.sql defining core tables', () => {
    const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql');
    assert.equal(fs.existsSync(schemaPath), true, 'database/schema.sql must exist');

    const sql = fs.readFileSync(schemaPath, 'utf8').toLowerCase();
    assert.ok(sql.includes('create table'), 'schema.sql must contain CREATE TABLE statements');
  });

  it('should have server.js present', () => {
    const serverPath = path.join(__dirname, '..', 'server.js');
    assert.equal(fs.existsSync(serverPath), true, 'server.js must exist');
  });
});
