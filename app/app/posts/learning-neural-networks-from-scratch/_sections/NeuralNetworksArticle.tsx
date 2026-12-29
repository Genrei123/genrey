import Image from "next/image";
import { neuralNetworksPost } from "@/lib/posts";
import ComputationGraph from "@/components/content/ComputationGraph";
import Link from "next/link";

export default function NeuralNetworksArticle() {
  return (
    <div className="learning-article">
      <p>
        I’ve been creating a viewer that shows the values and operations inside
        a calculation. It lets me follow an input through its weight, the
        running sum, the bias, and the activation. Having those steps on screen
        gives me something concrete to inspect while I work through the math.
      </p>

      <h2>Following one forward pass</h2>
      <p>
        The small example in my viewer starts with two inputs: 1 and 2. Their
        weights are 0.5 and −0.25, with a bias of 0. Multiplying each input by
        its weight gives 0.5 and −0.5. Those contributions cancel, so the
        weighted sum is 0. Adding the bias leaves 0, and applying sigmoid
        produces 0.5.
      </p>
      <div className="neural-equation" aria-label="Weighted sum calculation">
        <code>z = (1 × 0.5) + (2 × −0.25) + 0 = 0</code>
        <code>output = sigmoid(z) = 0.5</code>
      </div>
      <p>
        This is the graph from my two-input example. It shows the intermediate
        running sums and individual dependencies alongside the final result.
      </p>
      <div
        className="learning-graph"
        role="region"
        aria-label="Two-input computation graph"
        tabIndex={0}
      >
        <Image
          src={neuralNetworksPost.thumbnail.src}
          alt={neuralNetworksPost.thumbnail.alt}
          width={2120}
          height={653}
          sizes="(max-width: 800px) 100vw, 760px"
        />
      </div>
      <p>
        Working through a case this small helps me check the result by hand. I
        can see which operation created each value, where it is used next, and
        whether the output matches the arithmetic.
      </p>

      <h2>Making a larger graph readable</h2>
      <p>
        The larger example has 784 inputs, 3,140 values, and 3,139 dependencies.
        Every node is shown. At that scale, finding a particular input becomes
        part of the problem, so the viewer includes zoom controls, fit-to-width
        and fit-all views, and a search field for locating a node.
      </p>
      <ComputationGraph />
      <p>
        In the example I shared, searching for input 783 highlights that input
        and its weighted-input connection. The detail panel exposes its exact
        value and where it is used. I want to be able to trace one contribution
        through the larger calculation without losing its context.
      </p>
      <p>
        That larger graph displays a value of 779.443 before sigmoid and an
        output rounded to 1. For a large positive input, sigmoid approaches 1
        and its derivative becomes very small. An output near 1 alone does not
        tell me whether a model has learned anything useful; understanding the
        values that produced it is part of this exercise.
      </p>

      <h2>Understanding the backward pass</h2>
      <p>
        The graphs I’ve shared show the forward calculation. I’m also studying
        how gradients move through those dependencies during backpropagation.
        Each operation has a local derivative. The chain rule connects those
        derivatives so that a loss can be differentiated with respect to earlier
        values and, eventually, the network’s parameters.
      </p>
      <p>
        One detail I’m focusing on is what happens when a value contributes to
        more than one later calculation: the gradient contributions from those
        paths need to be added. Working backward through a small graph gives me
        a way to reason about that accumulation one operation at a time.
      </p>
      <p>
        Computing those gradients and updating the parameters are separate
        steps. After differentiating a loss, gradient descent can use the
        gradients and a learning rate to change the weights and bias. I’m
        working toward understanding that whole loop through my own networks.
      </p>

      <h2>What I’m focusing on now</h2>
      <ul>
        <li>
          Checking forward-pass calculations against small examples I can work
          through by hand.
        </li>
        <li>
          Understanding the chain rule, backward traversal, and gradient
          accumulation.
        </li>
        <li>
          Connecting those gradients to parameter updates in my own neural
          networks.
        </li>
      </ul>
      <p>
        This is an ongoing learning project. I’m documenting the computation
        graph as I build it and using it to make the next part of the math
        easier to inspect.
      </p>

      <h2>My 2026 learning record</h2>
      <p>
        I kept my original Python Value class alongside the forward-pass graph
        and close-up views of individual nodes. These are the calculations I can
        inspect now as I continue studying the backward pass.
      </p>
      <a
        className="year-article-image"
        href="/images/2026/neural-networks.png"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Open the full-size neural-network learning collage"
      >
        <Image
          src="/images/2026/neural-networks.png"
          alt="The original forward-pass graph, Python Value class, and selected nodes from the larger graph viewer."
          width={1350}
          height={1350}
          sizes="(max-width: 800px) 100vw, 760px"
          quality={90}
        />
      </a>
      <h2>Learning references</h2>
      <p>
        Andrej Karpathy is the inspiration for this work. His{" "}
        <a href="https://karpathy.ai/zero-to-hero.html">
          Neural Networks: Zero to Hero
        </a>{" "}
        course starts with building neural networks from scratch and explaining
        backpropagation. The{" "}
        <a href="https://github.com/karpathy/micrograd">micrograd repository</a>{" "}
        is a compact reference for scalar operations, computation graphs, and
        reverse-mode automatic differentiation.
      </p>
      <p>
        <Link href="/2026">View all my 2026 projects and achievements</Link>
      </p>
    </div>
  );
}
