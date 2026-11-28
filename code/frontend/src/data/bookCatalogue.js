export const stacks = [
    // West Wing Reference Stacks (along timber louver wall)
    { pos: [-11.8, 0, -3.3], rot: [0, Math.PI / 2, 0], w: 3.2, cat: 'Computer Science & AI', call: '004-006' },
    { pos: [-11.8, 0, 1.2],  rot: [0, Math.PI / 2, 0], w: 3.2, cat: 'Software Engineering & Cloud', call: '005.1' },

    // Mid-Bay Stacks (Acoustic division between North Window Study Bar & Main Hall)
    { pos: [-5.25, 0, -5.7], rot: [0, 0, 0], w: 5.4, cat: 'Applied Mathematics & Physics', call: '510-530', shelves: 4 },
    { pos: [5.25, 0, -5.7],  rot: [0, 0, 0], w: 5.4, cat: 'Mechanical & Robotics Engineering', call: '621-629', shelves: 4 },

    // East Wing Stacks (along eastern mezzanine balustrade)
    { pos: [11.8, 0, -3.3], rot: [0, -Math.PI / 2, 0], w: 3.2, cat: 'Management & Economics', call: '658' },
    { pos: [11.8, 0, 1.2],  rot: [0, -Math.PI / 2, 0], w: 3.2, cat: 'Research Theses & Journals', call: 'REF-01' },
  ];

// Demonstration holdings mapped to stacks in the digital twin.
export const catalogue = [
  ['The Practice of Management', 'Peter F. Drucker', 1, 4, 2],
  ['The Craft of Research', 'Wayne C. Booth et al.', 1, 5, 3],
  ['Clean Code', 'Robert C. Martin', 2, 1, 3],
  ['Introduction to Algorithms', 'Thomas H. Cormen et al.', 2, 0, 2],
  ['Artificial Intelligence: A Modern Approach', 'Stuart Russell and Peter Norvig', 3, 0, 3],
  ['The Pragmatic Programmer', 'Andrew Hunt and David Thomas', 3, 1, 2],
  ['Advanced Engineering Mathematics', 'Erwin Kreyszig', 4, 2, 2],
  ['Introduction to Robotics', 'John J. Craig', 4, 3, 3],
  ['The Principles of Scientific Management', 'Frederick W. Taylor', 5, 4, 3],
  ['A Brief History of Time', 'Stephen Hawking', 5, 2, 2],
].map(([title, author, floor, stack, shelf]) => {
  const {pos, rot, cat} = stacks[stack];
  const normal = [Math.sin(rot[1]), 0, Math.cos(rot[1])];
  const target = [pos[0] + normal[0] * .27, .34 + (shelf - 1) * .525, pos[2] + normal[2] * .27];
  return {title, author, floor, stack, shelf, subject: cat, normal, target};
});
