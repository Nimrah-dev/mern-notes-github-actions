const request = require('supertest');
const mongoose = require('mongoose');

// server.js app export karta hai (listen sirf require.main === module pe)
// const app = require('../server');
//
// jest.setTimeout(30000);
//
// // Test DB: docker run -d --name notes-test-mongo -p 27018:27017 mongo:7
// const TEST_URI =
//   process.env.TEST_MONGO_URI || 'mongodb://localhost:27018/notes_test';
//
//   beforeAll(async () => {
//     await mongoose.connect(TEST_URI);
//     });
//
//     afterEach(async () => {
//       // har test ke baad collections saaf
//         const { collections } = mongoose.connection;
//           for (const key of Object.keys(collections)) {
//               await collections[key].deleteMany({});
//                 }
//                 });
//
//                 afterAll(async () => {
//                   await mongoose.connection.dropDatabase();
//                     await mongoose.disconnect();
//                     });
//
//                     const createNote = (body = { title: 'test', content: 'hello' }) =>
//                       request(app).post('/api/notes').send(body);
//
//                       describe('GET /api/health', () => {
//                         it('returns 200', async () => {
//                             const res = await request(app).get('/api/health');
//                                 expect(res.status).toBe(200);
//                                     expect(res.body).toEqual({ status: 'ok' });
//                                       });
//                                       });
//
//                                       describe('POST /api/notes', () => {
//                                         it('creates a note', async () => {
//                                             const res = await createNote();
//                                                 expect([200, 201]).toContain(res.status);
//                                                     expect(res.body).toMatchObject({ title: 'test', content: 'hello' });
//                                                         expect(res.body._id).toBeDefined();
//                                                           });
//
//                                                             it('rejects a note without title', async () => {
//                                                                 const res = await createNote({ content: 'no title' });
//                                                                     expect(res.status).toBeGreaterThanOrEqual(400);
//                                                                       });
//                                                                       });
//
//                                                                       describe('GET /api/notes', () => {
//                                                                         it('returns empty array when no notes', async () => {
//                                                                             const res = await request(app).get('/api/notes');
//                                                                                 expect(res.status).toBe(200);
//                                                                                     expect(res.body).toEqual([]);
//                                                                                       });
//
//                                                                                         it('lists created notes', async () => {
//                                                                                             await createNote({ title: 'a', content: '1' });
//                                                                                                 await createNote({ title: 'b', content: '2' });
//                                                                                                     const res = await request(app).get('/api/notes');
//                                                                                                         expect(res.status).toBe(200);
//                                                                                                             expect(res.body).toHaveLength(2);
//                                                                                                               });
//                                                                                                               });
//
//                                                                                                               describe('PUT /api/notes/:id', () => {
//                                                                                                                 it('updates a note', async () => {
//                                                                                                                     const { body: note } = await createNote();
//                                                                                                                         const res = await request(app)
//                                                                                                                               .put(`/api/notes/${note._id}`)
//                                                                                                                                     .send({ title: 'updated', content: 'new content' });
//                                                                                                                                         expect(res.status).toBe(200);
//                                                                                                                                             expect(res.body.title).toBe('updated');
//                                                                                                                                               });
//
//                                                                                                                                                 it('returns error for non-existing id', async () => {
//                                                                                                                                                     const fakeId = new mongoose.Types.ObjectId();
//                                                                                                                                                         const res = await request(app)
//                                                                                                                                                               .put(`/api/notes/${fakeId}`)
//                                                                                                                                                                     .send({ title: 'x', content: 'y' });
//                                                                                                                                                                         expect(res.status).toBeGreaterThanOrEqual(400);
//                                                                                                                                                                           });
//                                                                                                                                                                           });
//
//                                                                                                                                                                           describe('DELETE /api/notes/:id', () => {
//                                                                                                                                                                             it('deletes a note', async () => {
//                                                                                                                                                                                 const { body: note } = await createNote();
//                                                                                                                                                                                     const res = await request(app).delete(`/api/notes/${note._id}`);
//                                                                                                                                                                                         expect([200, 204]).toContain(res.status);
//
//                                                                                                                                                                                             const list = await request(app).get('/api/notes');
//                                                                                                                                                                                                 expect(list.body).toHaveLength(0);
//                                                                                                                                                                                                   });
//
//                                                                                                                                                                                                     it('returns error for invalid id', async () => {
//                                                                                                                                                                                                         const res = await request(app).delete('/api/notes/not-an-id');
//                                                                                                                                                                                                             expect(res.status).toBeGreaterThanOrEqual(400);
//                                                                                                                                                                                                               });
//                                                                                                                                                                                                               });:wq
