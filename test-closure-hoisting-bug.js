function f(MY_ARGUMENT) {
  const Foo = () => <Bar prop={() => MY_ARGUMENT} />
  return Foo
}
