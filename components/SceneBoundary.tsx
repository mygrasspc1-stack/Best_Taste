'use client';

import { Component, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  onError: () => void;
};

type State = { failed: boolean };

/**
 * The Spline runtime re-throws a failed scene download as a render error.
 * Without a boundary that takes the whole app down, so catch it here and let
 * the static hero take over. Use a changing `key` to reset for a retry.
 */
export default class SceneBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
