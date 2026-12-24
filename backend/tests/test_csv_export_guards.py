"""Guards for behaviour the export already had: values read back intact."""

from test_csv_export import export, rows, task  # noqa: F401 (export is a fixture)


def test_special_characters_and_non_english_text_read_back_as_stored(export):
    title = 'Fix "login", then नमस्ते 日本語 café'
    description = "line one\nline two\r\nline three, done"

    response = export([task(title, description=description)])

    assert rows(response)[1][:2] == [title, description]


def test_long_text_is_not_truncated(export):
    description = "x" * 40_000

    response = export([task("Long", description=description)])

    assert rows(response)[1][1] == description


def test_line_breaks_in_title_and_non_english_description_read_back_as_stored(export):
    response = export([task("first\nsecond", description="नमस्ते 日本語")])

    assert rows(response)[1][:2] == ["first\nsecond", "नमस्ते 日本語"]
