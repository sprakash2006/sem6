import RAW from "./lectures";

// Learning outcomes shown on each course page.
const OUTCOMES = {
  aiml: [
    "Explain what AI is, intelligent agents and the PEAS framework",
    "Solve problems with uninformed and informed search, including A* and minimax",
    "Work through supervised learning algorithms with exam-style numericals",
    "Cluster data with k-means and hierarchical methods",
    "Analyse and forecast time series with moving averages and ARIMA",
    "Build intuition for perceptrons, activation functions and backpropagation",
    "Implement search and ML algorithms from scratch in C++, unit by unit",
    "Solve exam numericals: ID3, k-means, linkage, perceptron rule, backprop",
  ],
  cns: [
    "State the security goals and the attacks that threaten them",
    "Encrypt and decrypt with classical, symmetric and public-key ciphers",
    "Apply hashing, MACs and digital signatures",
    "Describe network security protocols such as SSL/TLS, IPsec and firewalls",
    "Recognise common cyber attacks and the stages of penetration testing",
    "Plan physical and network security controls",
    "Explain digital forensics, cloud security and blockchain fundamentals",
  ],
  genai: [
    "Distinguish discriminative and generative models",
    "Explain autoencoders, VAEs and GANs",
    "Trace self-attention and the transformer architecture end to end",
    "Describe how large language models are trained and fine-tuned",
    "Write effective zero-shot, few-shot and chain-of-thought prompts",
    "Evaluate real generative AI applications and their limits",
  ],
  ip: [
    "Describe image formation, sampling and quantisation",
    "Enhance images with point operations, histograms and spatial filters",
    "Segment images with thresholding, edge detection and region methods",
    "Apply erosion, dilation, opening and closing",
    "Extract features for recognising objects",
    "Compress images with Huffman, run-length and transform coding",
  ],
  hld: [
    "Follow a step-by-step framework for any system design interview",
    "Explain DNS, TCP/UDP, load balancers, proxies and horizontal scaling",
    "Choose between REST, GraphQL, gRPC, WebSockets and server-sent events",
    "Pick and model the right database, indexes and caching strategy",
    "Apply replication, sharding, consistent hashing and the CAP theorem",
    "Use message queues, Kafka and patterns like sagas, outbox and circuit breakers",
    "Design real systems end to end: Bitly, WhatsApp, Uber, YouTube, Ticketmaster and more",
  ],
};

export const toSec = (d) => (d || "").split(":").reduce((acc, n) => acc * 60 + (Number(n) || 0), 0);

export function fmtLong(sec) {
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  if (h && m === 60) return `${h + 1}h`;
  return h ? `${h}h ${m}m` : `${m}m`;
}

export const COURSES = RAW.map((c) => {
  const modules = c.modules.map((m, mi) => {
    const lectures = m.lectures.map((v, vi) => ({
      ...v, mi, vi, courseId: c.id, moduleId: m.id, videoId: v.id, key: `${m.id}:${v.id}`, seconds: toSec(v.duration),
    }));
    return { ...m, mi, lectures, seconds: lectures.reduce((s, v) => s + v.seconds, 0) };
  });
  const tally = {};
  modules.forEach((m) => m.lectures.forEach((v) => { if (v.channel) tally[v.channel] = (tally[v.channel] || 0) + 1; }));
  return {
    ...c,
    modules,
    outcomes: OUTCOMES[c.id] || [],
    seconds: modules.reduce((s, m) => s + m.seconds, 0),
    lectureCount: modules.reduce((s, m) => s + m.lectures.length, 0),
    instructors: Object.entries(tally).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count })),
  };
});

export const courseById = (id) => COURSES.find((c) => c.id === id);
export const flatLectures = (c) => c.modules.flatMap((m) => m.lectures);
export const ALL_LECTURES = COURSES.flatMap(flatLectures);

export function courseStats(c, done) {
  const total = c.lectureCount;
  const complete = flatLectures(c).filter((v) => done[v.key]).length;
  return { total, complete, pct: total ? Math.round((complete / total) * 100) : 0 };
}

export function resumePoint(c, progress) {
  const l = progress.last[c.id];
  if (l && c.modules[l.m] && c.modules[l.m].lectures[l.v]) return c.modules[l.m].lectures[l.v];
  const flat = flatLectures(c);
  return flat.find((v) => !progress.done[v.key]) || flat[0];
}

export const TOTALS = {
  courses: COURSES.length,
  modules: COURSES.reduce((n, c) => n + c.modules.length, 0),
  lectures: ALL_LECTURES.length,
  seconds: COURSES.reduce((n, c) => n + c.seconds, 0),
};
